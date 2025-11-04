sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/odata/ODataModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"

    //  "sap/ui/model/json/JSONModel",

], (Controller, ODataModel, MessageBox, MessageToast) => {
    "use strict";

    return Controller.extend("train.project1.controller.View1", {
        onInit() {
        },
        onSelectionChange(oEvent) {
            // var oSelectedItem = oEvent.getParameter("selectedItem");
            // if (oSelectedItem) {

            //     const sPath = oSelectedItem.getBindingContext().getPath();

            //     this.getView().byId("Categorieslist")
            //     .bindItems({
            //     path: sPath + "/Products",
            // template: new sap.m.StandardListItem({
            //     title: "{Name}",
            //     info:"{Price}",
            //     infoState:"Success",

            // }),

            var oItem = oEvent.getParameter("selectedItem");
            var sPath = oItem.getBindingContext().getPath();

            var oList = this.getView().byId("Categorieslist");
            oList.bindElement(sPath);

            var oModel = this.getView().getModel();
            oModel.read("/suppliers",
                {
                    urlParameters:
                    {
                        "$top": 10
                    },
                    success: function (oData, response) {
                        console.log(oData)
                    },
                    error: function (oError) {
                        console.log(oError)
                    }
                }
            )


        },
        onCreateProduct(oEvent) {
            var oModel = this.getView().getModel(oModel);
            if (!this.iProductID) {
                this.iProductID = 99;
            }
            else {
                this.iProductID += 1;
            }

            var oProduct = {
                "ID": this.iProductID,
                "Name": "Bread",
                "Description": "roasted grain bread",
                "ReleaseDate": "/Date(694224000000)/",
                "DiscontinuedDate": null,
                "Rating": 3,
                "Price": "2.5"
            }
            oModel.create("/Products", oProduct, {
                success: function (oData) {

                    MessageBox.success("Product Created" + oData.Name)

                },
                error: function (oError) {
                    var oMsg = JSON.parse(oError.responseText)
                    MessageBox.error(oMsg.error.innererror.message)



                }
            }
            )
        },
        onSaveEntry: function () {
            var oModel = this.getView().getModel();
            this._oCreateContext = oModel.createEntry("/Products", {
            });
            if (!this._oCreateDialog) {
                this._oCreateDialog = sap.ui.xmlfragment("train.project1.view.Fragment.Product", this);
                // this.getView().addDependent(this._oCreateDialog);
            }

            // Bind dialog to new context
            this._oCreateDialog.setBindingContext(this._oCreateContext);
            this._oCreateDialog.setModel(oModel); // important
            this._oCreateDialog.open();
        },
        onSaveProduct: function () {
            var oModel = this.getView().getModel();
            var oPendingChanges = oModel.getPendingChanges();

            if (Object.keys(oPendingChanges).length === 0) {
                MessageToast.show("No changes to save.");
                return;
            }

            oModel.submitChanges({
                success: function () {
                    MessageToast.show("Product created Successfully");
                },
                error: function () {
                    MessageBox.error("Failed to create product.");
                }
            });

            this._oCreateDialog.close();
        },
        onCancelProduct: function () {
            var oModel = this.getView().getModel();

            if (this._oCreateContext) {
                oModel.deleteCreatedEntry(this._oCreateContext);
                this._oCreateContext = null;
            }
            this._oCreateDialog.close();
        },
        onDeleteEntry: function () {

            // var oModel = this.getView().getModel();

            // var path = '/Products(5)'




            // oModel.remove(path, {
            //     success: function () {
            //         MessageBox.success("Deleted data");
            //     },
            //     error: function () {
            //         MessageBox.error("Deletion failed");
            //     }
            // })



            // var oTable = this.byId("TableItems");
            // var oModel = this.getView().getModel();
            // var oSelected = oTable.getSelectedItem();
            // if (!oSelected) {
            //     sap.m.MessageToast.show("please select a row to delete");
            //     return;
            // }

            // var sPath = oSelected.getBindingContext().getPath();
            // oModel.remove(sPath, {
            //     success: function () {
            //         MessageToast.show("Row deleted");
            //     },
            //     error: function () {
            //         MessageToast.show("error deleting row");
            //     }
            // });

            var oTable = this.byId("TableItems"); // Replace "myTable" with your table ID
            var aSelectedItems = oTable.getSelectedItems();

            if (aSelectedItems.length > 0) {
                var oModel = this.getView().getModel();
                aSelectedItems.forEach(function (oItem) {
                    var sPath = oItem.getBindingContext().getPath();
                    
                    oModel.remove(sPath, {
                        success: function () {
                            MessageToast.show("rows deleted");
                        },
                        error: function ()
                        {
                            MessageToast.show("error deleting rows")
                        }
                    })
                });
           
        }




    },
    onListUpdateFinished: function (oEvent) {
            var oTotal = oEvent.getParameter("total");
            var sTitle = this.byId("Title");
            sTitle.setText("Total number of products" + " " + oTotal);



        },

        onUpdateEntry: function () {

            var oModel = this.getView().getModel();
            // var sPath = '/Products(187)'
            var sPath = oModel.createKey("/Products", {
                ID: "628",
            });

            var oUpdatedData = {
                "Name": "icecream",
                "Description": "satthireddy"

            };
            oModel.update(sPath, oUpdatedData, {
                success: function () {
                    MessageBox.show("Record updated successfully!");

                    oModel.refresh();
                },
                error: function (oError) {
                    MessageBox.show("Error updating record: " + oError.message);
                }
            });
        },

        // onListUpdateFinished: function (oEvent) {
        //     var oTotal = oEvent.getParameter("total");
        //     var sTitle = this.byId("Title");
        //     sTitle.setText("Total number of products" + " " + oTotal);



        // },


        onAfterRendering() {

    }

        });
});