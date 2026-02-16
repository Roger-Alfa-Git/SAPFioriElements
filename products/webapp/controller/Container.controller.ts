import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import FullscreenPage from "sap/m/semantic/FullscreenPage";

/**
 * @namespace com.alfagroup.products.controller
 */

export default class container extends BaseController {

    public onInit(): void {
        this.viewModel();
    }

    private viewModel(): void {
        const data = {
            layout: "OneColumn",
            previousLayout: "",
            actionButtonsInfo: {
                midColumn: {
                    fullScreen: false
                }
            }
        }
        const model = new JSONModel(data);
        this.setModel(model, "view");
    }

}