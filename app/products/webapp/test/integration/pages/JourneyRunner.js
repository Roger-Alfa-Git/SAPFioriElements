sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/products/test/integration/pages/ProductSetMain"
], function (JourneyRunner, ProductSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/products') + '/test/flp.html#app-preview',
        pages: {
			onTheProductSetMain: ProductSetMain
        },
        async: true
    });

    return runner;
});

