sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/globalaccount/test/integration/pages/OrganizationsSetList",
	"com/alfagroup/globalaccount/test/integration/pages/OrganizationsSetObjectPage"
], function (JourneyRunner, OrganizationsSetList, OrganizationsSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/globalaccount') + '/test/flp.html#app-preview',
        pages: {
			onTheOrganizationsSetList: OrganizationsSetList,
			onTheOrganizationsSetObjectPage: OrganizationsSetObjectPage
        },
        async: true
    });

    return runner;
});

