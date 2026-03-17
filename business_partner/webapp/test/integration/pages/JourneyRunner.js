sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/businesspartner/test/integration/pages/BusinessPartnerSetList",
	"com/alfagroup/businesspartner/test/integration/pages/BusinessPartnerSetObjectPage"
], function (JourneyRunner, BusinessPartnerSetList, BusinessPartnerSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/businesspartner') + '/test/flp.html#app-preview',
        pages: {
			onTheBusinessPartnerSetList: BusinessPartnerSetList,
			onTheBusinessPartnerSetObjectPage: BusinessPartnerSetObjectPage
        },
        async: true
    });

    return runner;
});

