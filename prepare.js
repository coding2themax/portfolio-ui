module.exports = function prepare($) {
  var commandline = [
    '<form id=command><label><span class="cmd-prompt"></span>',
    '<input autofocus autocapitalize=off spellcheck=false autocorrect=off contenteditable id="cmd-input">',
    '<span class=wait id="cmd-cursor">&nbsp;</span></label></form>',
    "<script src=/js/blocker.js></script>",
    "<script src=/js/keyboardSounds.js></script>",
    "<script src=/js/commandline.js></script>",
  ].join("");

  // strip particular elements
  $("style,iframe,frame,frameset,img,hr,br,video").remove();
  $("link[rel=stylesheet]").remove();
  $("[style]").each(function () {
    $(this).removeAttr("style");
    console.log("removed style from:", this);
  });

  // expose the content of scripts
  $("script").each(function () {
    $(this).attr("type", "text/plain");
    console.log("converted script to text/plain:", this);
  });

  // all documents have an [END] at the...
  // TODO parser question?
  $("body").append("<pre id=lmb-footer>\n\n     [End]</pre>");

  // insert command prompt
  $("body").append(commandline);
  console.log("inserted command prompt");
  // styles (early to attempt to avoid FOUC)
  $("body").prepend(
    "<link class=ignore rel=stylesheet href=/css/linemode.css type=text/css>"
  );

  // link numbering
  $("a").each(function (i) {
    var $el = $(this);
    $el.append("[" + (i + 1) + "]");
    console.log("numbered link:", i + 1);
  });

  var root = $.root ? $.root().get(0) : $._root;
  require("cheerio-event-handlers")(root);
  // node compat
  return $;
};
