sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/zwarehouse/movements/zwhmovapp/test/integration/pages/ZWHC_WH_MOVEMENTSList",
	"com/zwarehouse/movements/zwhmovapp/test/integration/pages/ZWHC_WH_MOVEMENTSObjectPage"
], function (JourneyRunner, ZWHC_WH_MOVEMENTSList, ZWHC_WH_MOVEMENTSObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/zwarehouse/movements/zwhmovapp') + '/test/flp.html#app-preview',
        pages: {
			onTheZWHC_WH_MOVEMENTSList: ZWHC_WH_MOVEMENTSList,
			onTheZWHC_WH_MOVEMENTSObjectPage: ZWHC_WH_MOVEMENTSObjectPage
        },
        async: true
    });

    return runner;
});

