/**
 * Hide ad-blocker injected CSS text that appears on the page
 * This script detects and hides text nodes that contain ad-blocker CSS selectors
 */
(function () {
    'use strict';

    // Common patterns found in ad-blocker injected CSS
    var adBlockPatterns = [
        'google_ads_iframe',
        'taboola',
        'display:none!important',
        'min-height:0!important',
        'height:0!important',
        'credential_picker_container',
        'amp_floatingAdDiv',
        'ez-content-blocker-container'
    ];

    function hideAdBlockText() {
        // Get all text nodes in the document
        var walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        var textNodes = [];
        var node;

        // Collect all text nodes
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }

        // Check each text node for ad-blocker patterns
        textNodes.forEach(function (textNode) {
            var text = textNode.textContent || textNode.nodeValue || '';

            // Check if the text contains ad-blocker patterns
            var containsAdBlockPattern = adBlockPatterns.some(function (pattern) {
                return text.indexOf(pattern) !== -1;
            });

            // If it looks like CSS selectors with display:none, hide it
            if (containsAdBlockPattern && text.indexOf(':is(') === 0 && text.indexOf('display:none') !== -1) {
                var parentElement = textNode.parentNode;
                if (parentElement) {
                    // Create a span to wrap the text node and hide it
                    var hiddenSpan = document.createElement('span');
                    hiddenSpan.style.display = 'none';
                    hiddenSpan.style.visibility = 'hidden';
                    hiddenSpan.className = 'adblock-css-hidden';

                    // Replace the text node with the hidden span
                    parentElement.insertBefore(hiddenSpan, textNode);
                    hiddenSpan.appendChild(textNode);
                }
            }
        });
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hideAdBlockText);
    } else {
        hideAdBlockText();
    }

    // Also run after a short delay to catch any late injections
    setTimeout(hideAdBlockText, 100);
    setTimeout(hideAdBlockText, 500);

})();
