sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/legalguardians/test/integration/pages/LegalGuardiansSetMain"
], function (JourneyRunner, LegalGuardiansSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/legalguardians') + '/test/flp.html#app-preview',
        pages: {
			onTheLegalGuardiansSetMain: LegalGuardiansSetMain
        },
        async: true
    });

    return runner;
});

