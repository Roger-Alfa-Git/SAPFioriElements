sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"productsflexibleprogrammingmodel/test/integration/pages/ProductsSetMain"
], function (JourneyRunner, ProductsSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('productsflexibleprogrammingmodel') + '/test/flp.html#app-preview',
        pages: {
			onTheProductsSetMain: ProductsSetMain
        },
        async: true
    });

    return runner;
});

