import Controller from "sap/fe/core/PageController";
import Table from "sap/fe/macros/table/Table";
import EventBus from "sap/ui/core/EventBus";
import Context from "sap/ui/model/odata/v4/Context";

/**
 * @namespace com.alfagroup.products.ext.main
 */

export default class Main extends Controller {

    eventBus: EventBus;

    public refreshTable(): void {
        const table = this.byId("table") as Table;
        table.refresh();
    }


    public async onCreatePress(): Promise<void> {
        const context = this.getView()?.getBindingContext() as Context;
        await this.getExtensionAPI().getEditFlow().createDocument("/ProductSet", {
            creationMode: "NewPage"
        });
        this.refreshTable();
    }

    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf com.alfagroup.products.ext.main.Main
     */
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller
        this.eventBus = this.getAppComponent().getEventBus();
        this.eventBus.subscribe("products.eventBus","refreshTable",this.refreshTable.bind(this));
    }

    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf com.alfagroup.products.ext.main.Main
     */
    // public  onBeforeRendering(): void {
    //
    //  }

    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf com.alfagroup.products.ext.main.Main
     */
    // public  onAfterRendering(): void {
    //
    //  }

    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf com.alfagroup.products.ext.main.Main
     */
    // public onExit(): void {
    //
    //  }

}