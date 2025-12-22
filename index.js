var connect = require("connect"),
  morgan = require("morgan"),
  serveStatic = require("serve-static"),
  cheerio = require("cheerio"),
  parse = require("url").parse,
  path = require("path"),
  urlparse = require("url"),
  prepare = require("./prepare"),
  serve = require("./serve"),
  fs = require("fs");

function inject(body, base) {
  if (body.toUpperCase().indexOf("<BODY") === -1) {
    // damn bodyless things...
    body = "<body>" + body + "</body>";
  }

  $ = cheerio.load(body);
  $ = prepare($, require("url"));
  // FIXME escape & but don't bork the command line

  return $.html();
}

function isValidUrl(s) {
  var regexp =
    /^(?:(?:https?|ftp):\/\/)(?:\S+(?::\S*)?@)?(?:(?!10(?:\.\d{1,3}){3})(?!127(?:\.\d{1,3}){3})(?!169\.254(?:\.\d{1,3}){2})(?!192\.168(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]+-?)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]+-?)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/i;
  return regexp.test(s);
}

function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader(
    "Permissions-Policy",
    "geolocation=(), microphone=(), camera=()"
  );
  // Keep CSP conservative; adjust if you need inline styles/scripts later.
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  );
  next();
}

process.cwd(); // tiny hack for live server

connect()
  .use(morgan("dev"))
  .use(securityHeaders)
  .use(serve("/www/", "public", inject))
  .use(serveStatic("public"))
  //.use(proxy)
  .use(function (req, res) {
    res.writeHead(404);
    fs.createReadStream("public/Error404.html").pipe(res);
  })
  .listen(process.env.PORT || 8000);
