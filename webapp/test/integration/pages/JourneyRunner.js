sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/legalguardians2/test/integration/pages/LegalGuardiansSetMain"
], function (JourneyRunner, LegalGuardiansSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/legalguardians2') + '/test/flp.html#app-preview',
        pages: {
			onTheLegalGuardiansSetMain: LegalGuardiansSetMain
        },
        async: true
    });

    return runner;
});

