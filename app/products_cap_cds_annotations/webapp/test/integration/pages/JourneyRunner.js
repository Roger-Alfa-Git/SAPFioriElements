sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"productscapcdsannotations/test/integration/pages/ProductsSetList",
	"productscapcdsannotations/test/integration/pages/ProductsSetObjectPage"
], function (JourneyRunner, ProductsSetList, ProductsSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('productscapcdsannotations') + '/test/flp.html#app-preview',
        pages: {
			onTheProductsSetList: ProductsSetList,
			onTheProductsSetObjectPage: ProductsSetObjectPage
        },
        async: true
    });

    return runner;
});

