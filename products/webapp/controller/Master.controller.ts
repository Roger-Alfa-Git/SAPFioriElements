import Control from "sap/ui/core/Control";
import BaseController from "./BaseController";
import { FilterBar$SearchEvent, FilterBar$ClearEvent } from "sap/ui/comp/filterbar/FilterBar";
import Input from "sap/m/Input";
import ComboBox from "sap/m/ComboBox";
import RatingIndicator from "sap/m/RatingIndicator";
import RangeSlider from "sap/m/RangeSlider";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import Table from "sap/m/Table";
import ListBinding from "sap/ui/model/ListBinding";
import Utils from "../utils/Utils";
import ColumnListItem from "sap/m/ColumnListItem";
import Context from "sap/ui/model/Context";
import Event from "sap/ui/base/Event";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace com.alfagroup.products.controller
 */

export default class Master extends BaseController {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {
        const utils = new Utils();
        utils.test();
    }

    public onSearch(event: FilterBar$SearchEvent): void {
        const controls = event.getParameter("selectionSet") as Control[];
        const product = (controls[0] as Input).getValue();
        const supplier = (controls[1] as ComboBox).getSelectedKey();
        const category = (controls[2] as ComboBox).getSelectedKey();
        const stock = (controls[3] as ComboBox).getSelectedKey();
        const rating = (controls[4] as RatingIndicator).getValue();
        const slider = (controls[5] as RangeSlider);
        const min = slider.getValue();
        const max = slider.getValue2();
        const filters = [];

        if (product) {
            filters.push(
                new Filter({
                    filters: [
                        new Filter("product", FilterOperator.Contains, product),
                        new Filter("productName", FilterOperator.Contains, product)
                    ],
                    and: false
                }));
        }

        if (supplier) {
            filters.push(
                new Filter("supplier_ID", FilterOperator.EQ, supplier));
        }

        if (category) {
            filters.push(
                new Filter("category_ID", FilterOperator.EQ, category));
        }

        if (stock) {
            filters.push(
                new Filter("stock_code", FilterOperator.EQ, stock));
        }

        if (rating) {
            filters.push(new Filter("rating", FilterOperator.EQ, rating));
        }

        if (slider) {
            filters.push(new Filter("price", FilterOperator.BT, min, max));
        }

        this.applyFilter(filters);

    }

    private applyFilter(filters: Filter[]) {
        const table = this.byId("table") as Table;
        const binding = table.getBinding("items") as ListBinding;
        binding.filter(filters);

        const utils = new Utils();
        utils.getCount(this, filters);
    }

    public onClear(event: FilterBar$ClearEvent): void {
        const controls = event.getParameter("selectionSet") as Control[];
        (controls[0] as Input).setValue("");
        (controls[1] as ComboBox).setSelectedKey("");
        (controls[2] as ComboBox).setSelectedKey("");
        (controls[3] as ComboBox).setSelectedKey("");
        (controls[4] as RatingIndicator).setValue("");
        const slider = (controls[5] as RangeSlider);
        slider.setValue(0, {});
        slider.setValue2(100);

        this.applyFilter([]);
    }

    public async handleCreatePress(): Promise<void> {
        const utils = new Utils();
        const id = await utils.crud(this, 'create');
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "TwoColumnsMidExpanded");

        const router = this.getRouter();
        router.navTo("RouteDetails", {
            ID: id,
            action: 'create'
        });
    }


    public onNavToDetails(event: Event): void {

        const item = (event.getSource() as Table).getSelectedItem() as ColumnListItem;
        const bindingContext = item.getBindingContext("products") as Context;
        const id = bindingContext.getProperty("ID") as String;

        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "TwoColumnsMidExpanded");

        const router = this.getRouter();
        router.navTo("RouteDetails", {
            ID: id,
            action: 'edit'
        });
    }
}
