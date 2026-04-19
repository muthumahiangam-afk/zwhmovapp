sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.zwarehouse.movements.zwhmovapp',
            componentId: 'ZWHC_WH_MOVEMENTSList',
            contextPath: '/ZWHC_WH_MOVEMENTS'
        },
        CustomPageDefinitions
    );
});