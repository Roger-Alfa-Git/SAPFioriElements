import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import Filter from "sap/ui/model/Filter";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import Title from "sap/m/Title";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import Context from "sap/ui/model/odata/v4/Context";
import FilterOperator from "sap/ui/model/FilterOperator";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";

/**
 * @namespace com.alfagroup.products.utils 
 */

export default class Utils {

    public async crud(controller: Controller, action: string, bindingContext?: Context, model?: JSONModel): Promise<void | string> {

        const resourceBundle = ((controller.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        const $this = this;

        if (action === 'create') {
            return await $this._create(controller);
        }

        MessageBox.confirm(resourceBundle.getText("question") || 'no text defined'), {
            actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
            emphasizedAction: MessageBox.Action.OK,
            onClose: async function (sAction: string): Promise<void | string> {
                if (sAction === MessageBox.Action.OK) {
                    switch (action) {
                        case 'update': return await $this._update(controller, bindingContext, model);
                        case 'delete': return await $this._delete(controller, bindingContext);
                    }
                }
            }
        }
    }

    private async _create(controller: Controller): Promise<string> {
        const model = (controller.getOwnerComponent() as UIComponent).getModel("products") as ODataModel;
        const bindList = model.bindList("/ProductsSet") as ODataListBinding;
        const context = bindList.create() as Context;
        await context.created();
        const id = context.getProperty("ID");
        console.log(id);
        return id;
    }

    private async _update(controller: Controller, bindingContext?: Context, model?: JSONModel): Promise<void> {
        await bindingContext?.setProperty("product", model?.getProperty("/product"));
        await bindingContext?.setProperty("productName", model?.getProperty("/productName"));
        await bindingContext?.setProperty("description", model?.getProperty("/description"));
        await bindingContext?.setProperty("supplier_ID", model?.getProperty("/supplier_ID"));
        await bindingContext?.setProperty("category_ID", model?.getProperty("/category_ID"));
        await bindingContext?.setProperty("subCategory_ID", model?.getProperty("/subCategory_ID"));
        await bindingContext?.setProperty("stock_code", model?.getProperty("/stock_code"));
        await bindingContext?.setProperty("rating", model?.getProperty("/rating"));
        await bindingContext?.setProperty("price", model?.getProperty("/price"));
        await bindingContext?.setProperty("currency", "USD");

    }

    private async _delete(controller: Controller, bindingContext?: Context): Promise<void> {

    }

    public getCount(controller: Controller, filters: Filter[]): void {
        const model = (controller.getOwnerComponent() as UIComponent).getModel("products") as ODataModel;
        const bindList = model.bindList("/ProductsSet") as ODataListBinding;
        bindList.filter(filters);

        const resourceBundle = ((controller.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;

        bindList.requestContexts().then((contexts) => {
            const length = contexts.length;
            const title = controller.byId("title") as Title;
            title.setText(resourceBundle.getText("count", [length]));
        });
    }

    public copy(bindingContext: Context): object {
        let odata = {
            product: bindingContext.getProperty("product"),
            productName: bindingContext.getProperty("productName"),
            description: bindingContext.getProperty("description"),
            supplier_ID: bindingContext.getProperty("supplier_ID"),
            category_ID: bindingContext.getProperty("category_ID"),
            subCategory_ID: bindingContext.getProperty("subCategory_ID"),
            rating: bindingContext.getProperty("rating"),
            stock_code: bindingContext.getProperty("stock_code"),
            price: bindingContext.getProperty("price"),
            currency: bindingContext.getProperty("currency")
        }
        return odata;
    }
    public test(): void {
        const model = new ODataModel({
            serviceUrl: "/odata/v4/logali-group/",
            odataVersion: "4.0",
            autoExpandSelect: true,
            earlyRequests: true,
            operationMode: "Server",
            ignoreAnnotationsFromMetadata: true
        });
        const filter = new Filter("ID", FilterOperator.EQ, "069c00cb-ebbe-4b59-b87b-6d505245dea3");
        const bindList = model.bindList("/ProductsSet", undefined, undefined, undefined, {
            $select: "product,productName,description,supplier_ID,category_ID,subCategory_ID,stock_code,rating,price,currency"
        }) as ODataListBinding;
        bindList.requestContexts().then((contexts) => {
            contexts.forEach((context) => {
                console.log(context.getProperty("product"));
            });
        });
    }

}