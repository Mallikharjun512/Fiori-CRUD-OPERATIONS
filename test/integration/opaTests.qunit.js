/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["train/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
