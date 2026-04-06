sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/alfagroup/therapists/test/integration/pages/TherapistsSetMain"
], function (JourneyRunner, TherapistsSetMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/alfagroup/therapists') + '/test/flp.html#app-preview',
        pages: {
			onTheTherapistsSetMain: TherapistsSetMain
        },
        async: true
    });

    return runner;
});

