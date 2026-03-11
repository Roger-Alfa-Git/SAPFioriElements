sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheProductsSetList.iSeeThisPage();
            Then.onTheProductsSetList.onFilterBar().iCheckFilterField("Currency");
            Then.onTheProductsSetList.onTable().iCheckColumns(4, {"product":{"header":"Product"},"productName":{"header":"Product Name"},"description":{"header":"Description"},"price":{"header":"Price"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheProductsSetList.onFilterBar().iExecuteSearch();
            
            Then.onTheProductsSetList.onTable().iCheckRows();

            When.onTheProductsSetList.onTable().iPressRow(0);
            Then.onTheProductsSetObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});