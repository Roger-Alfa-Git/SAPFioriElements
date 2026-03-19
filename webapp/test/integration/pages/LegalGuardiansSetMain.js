sap.ui.define(['sap/fe/test/TemplatePage'], function(TemplatePage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new TemplatePage(
        'com.alfagroup.legalguardians2::LegalGuardiansSetMain',
        CustomPageDefinitions
    );
});