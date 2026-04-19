sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.zwarehouse.movements.zwhmovapp',
            componentId: 'ZWHC_WH_MOVEMENTSObjectPage',
            contextPath: '/ZWHC_WH_MOVEMENTS'
        },
        CustomPageDefinitions
    );
});