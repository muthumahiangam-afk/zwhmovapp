sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZWHC_WH_MOVEMENTSList.iSeeThisPage();
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("MovementID");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Material");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("MovType");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Quantity");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Plant");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Created By");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Created On");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Changed By");
            Then.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iCheckFilterField("Changed On");
            Then.onTheZWHC_WH_MOVEMENTSList.onTable().iCheckColumns(9, {"MovementID":{"header":"MovementID"},"Material":{"header":"Material"},"MovType":{"header":"MovType"},"Quantity":{"header":"Quantity"},"Plant":{"header":"Plant"},"CreatedBy":{"header":"Created By"},"CreatedAt":{"header":"Created On"},"LastChangedBy":{"header":"Changed By"},"LastChangedAt":{"header":"Changed On"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZWHC_WH_MOVEMENTSList.onFilterBar().iExecuteSearch();
            
            Then.onTheZWHC_WH_MOVEMENTSList.onTable().iCheckRows();

            When.onTheZWHC_WH_MOVEMENTSList.onTable().iPressRow(0);
            Then.onTheZWHC_WH_MOVEMENTSObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});