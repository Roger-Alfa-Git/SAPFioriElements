sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"productsxmlannotations/test/integration/pages/ProductsSetList",
	"productsxmlannotations/test/integration/pages/ProductsSetObjectPage"
], function (JourneyRunner, ProductsSetList, ProductsSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('productsxmlannotations') + '/test/flp.html#app-preview',
        pages: {
			onTheProductsSetList: ProductsSetList,
			onTheProductsSetObjectPage: ProductsSetObjectPage
        },
        async: true
    });

    return runner;
});

