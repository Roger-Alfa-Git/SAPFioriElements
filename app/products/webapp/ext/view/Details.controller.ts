import Controller from "sap/fe/core/PageController";
import Button, { Button$PressEvent } from "sap/m/Button";
import EventBus from "sap/ui/core/EventBus";
import JSONModel from "sap/ui/model/json/JSONModel";
import Context from "sap/ui/model/odata/v4/Context";

/**
 * @namespace com.alfagroup.products.ext.view
 */

export default class Details extends Controller {

    eventBus: EventBus;

    public async onEditPress(): Promise<void> {
        const context = this.getView()?.getBindingContext() as Context;
        await this.getExtensionAPI().getEditFlow().editDocument(context);
        this.refreshTable();
    }

    public async onModelContextChange(): Promise<void> {
        const context = this.getView()?.getBindingContext() as Context;
        await context.setProperty("HasDraftEntity", true);
        const isActiveEntity = await context.requestProperty("IsActiveEntity");

        if (isActiveEntity !== undefined) {
            const model = this.getView()?.getModel("ui") as JSONModel;
            model.setProperty("/isEditable", !isActiveEntity);
        }
    }

    public backToMain () : void {
        this.getExtensionAPI().getRouting().navigateToRoute("/");
    }

    public refreshTable(): void {
        this.eventBus.publish("products.eventBus", "refreshTable");
    }

    public async onDeletePress(): Promise<void> {
        const context = this.getView()?.getBindingContext() as Context;
        await this.getExtensionAPI().getEditFlow().deleteDocument(context);
        this.refreshTable();
    }

    public async onSavePress(): Promise<void> {
        const context = this.getView()?.getBindingContext() as Context;
        await this.getExtensionAPI().getEditFlow().saveDocument(context);
        this.refreshTable();
    }

    public async onCancelPress(event: Button$PressEvent): Promise<void> {
        const button = event.getSource() as Button;
        const context = this.getView()?.getBindingContext() as Context;
        await this.getExtensionAPI().getEditFlow().cancelDocument(context, {
            control: button
        });
        this.refreshTable();
        this.backToMain();
    }


    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf com.alfagroup.products.ext.view.Details
     */
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller
        this.eventBus = this.getAppComponent().getEventBus();
    }

    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf com.alfagroup.products.ext.view.Details
     */
    // public  onBeforeRendering(): void {
    //
    //  }

    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf com.alfagroup.products.ext.view.Details
     */
    // public  onAfterRendering(): void {
    //
    //  }

    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf com.alfagroup.products.ext.view.Details
     */
    // public onExit(): void {
    //
    //  }
}