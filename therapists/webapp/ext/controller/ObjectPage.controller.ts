import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import ExtensionAPI from 'sap/fe/templates/ObjectPage/ExtensionAPI';
import JSONModel from 'sap/ui/model/json/JSONModel';
import Fragment from 'sap/ui/core/Fragment';
import View from 'sap/ui/core/mvc/View';
import Dialog from 'sap/m/Dialog';
import { DatePicker$ChangeEvent } from 'sap/m/DatePicker';
import Model from 'sap/ui/model/Model';
import { ComboBox$ChangeEvent } from 'sap/m/ComboBox';
import Context from 'sap/ui/model/odata/v4/Context';
import ListItem from 'sap/ui/core/ListItem';
import SinglePlanningCalendar, { SinglePlanningCalendar$AppointmentDropEvent } from 'sap/m/SinglePlanningCalendar';
import ODataListBinding from 'sap/ui/model/odata/v4/ODataListBinding';
import { SinglePlanningCalendar$AppointmentSelectEvent } from 'sap/m/SinglePlanningCalendar';
import DateFormat from 'sap/ui/core/format/DateFormat';

/**
 * @namespace com.alfagroup.therapists.ext.controller
 * @controller
 */
export default class ObjectPage extends ControllerExtension<ExtensionAPI> {

	dialog: Dialog;

	static overrides = {
		/**
		 * Called when a controller is instantiated and its View controls (if available) are already created.
		 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
		 * @memberOf com.alfagroup.therapists.ext.controller.ObjectPage
		 */
		onInit(this: ObjectPage) {
			// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
			const model = this.base.getExtensionAPI().getModel();
			this.formModel();
		}
	}

	private formModel(): void {
		let data: {
			patient_ID: string,
			type_ID: string,
			title: string,
			description: string,
			beginDate: Date | null,
			endDate: Date | null,
			startDate: string,
			endDate2: string,
			block_ID: string,
			beginTime: string,
			endTime: string
		} = {
			patient_ID: "",
			type_ID: "",
			title: "",
			description: "",
			beginDate: null,
			endDate: null,
			startDate: "",
			endDate2: "",
			block_ID: "",
			beginTime: "",
			endTime: ""
		}

		const model = new JSONModel(data);
		this.base.getView().setModel(model, "form");

	}

	public async onOpenForm(): Promise<void> {
		const view = this.base.getView() as View;

		this.dialog ??= await Fragment.load({
			id: view.getId(),
			name: "com.alfagroup.therapists.ext.fragment.Form",
			controller: this
		}) as Dialog;

		view.addDependent(this.dialog);

		this.dialog.bindElement({
			path: '/',
			model: ''
		});

		this.dialog.open();
	}

	public onCancelPress(): void {
		this.dialog.close();
	}

	public onChangeDate(event: DatePicker$ChangeEvent): void {
		let sDate = event.getParameter("value") as string;
		let model = (this.base.getView() as View).getModel("form") as JSONModel;

		model.setProperty("/endDate", new Date(sDate + "T00:00:00"));
		model.setProperty("/startDate", sDate);
		model.setProperty("/endDate2", sDate);
	}

	public onChangeBlock(event: ComboBox$ChangeEvent): void {
		let item = event.getSource().getSelectedItem() as ListItem;
		let bindingContext = item.getBindingContext() as Context;
		let sTimeText = item.getAdditionalText() as string;
		let aTimes = sTimeText.split("  - ");
		let sBeginTime = aTimes[0];
		let sEndTime = aTimes[1];

		let model = (this.base.getView() as View).getModel("form") as JSONModel;
		model.setProperty("/beginTime", sBeginTime);
		model.setProperty("/endTime", sEndTime);
	}

	public async onCreatePress(): Promise<void> {
		let model = (this.base.getView() as View).getModel("form") as JSONModel;
		let newData = {
			patient_ID: model.getProperty("/patient_ID"),
			typeAppointment_ID: model.getProperty("/type_ID"),
			title: model.getProperty("/title"),
			description: model.getProperty("/description"),
			beginDate: model.getProperty("/startDate"),
			endDate: model.getProperty("/endDate2"),
			block_ID: model.getProperty("/block_ID"),
			beginTime: model.getProperty("/beginTime"),
			endTime: model.getProperty("/endTime"),
			startDate: model.getProperty("/startDate") + "T" + model.getProperty("/beginTime"),
			endDate2: model.getProperty("/endDate2") + "T" + model.getProperty("/endTime")
		}
		let planningCalendar = this.base.getExtensionAPI().byId("fe::CustomSubSection::PlanningCalender--calander") as SinglePlanningCalendar;
		let bindList = planningCalendar.getBinding("appointments") as ODataListBinding;

		await bindList.create(newData).created();
		this.reset();

	}

	public reset(): void {
		this.formModel();
		this.onCancelPress();
	}

	public async onNavToAppointment(event: SinglePlanningCalendar$AppointmentSelectEvent): Promise<void> {
		let model = (this.base.getView() as View).getModel("ui") as JSONModel;
		let isActiveEntity = model.getProperty("/isEditable") as boolean;
		let appointment = event.getParameter("appointment");
		let contextAppointment = appointment?.getBindingContext() as Context;
		let sAppointmentID = await contextAppointment.requestProperty("ID");
		let context = this.base.getExtensionAPI().getBindingContext() as Context;
		let sTherapistsID = await context.requestProperty("ID");

		this.base.getExtensionAPI().getRouting().navigateToRoute("AppointmentsSetAppointmentsPage", {
			TherapistsSetKey: sTherapistsID,
			boolean1: !isActiveEntity,
			toAppointmentsKey: sAppointmentID,
			boolean2: !isActiveEntity
		});

	}

	public async onAppointmentDrop(event: SinglePlanningCalendar$AppointmentDropEvent): Promise<void> {
		let oStartDate = event.getParameter("startDate") as Date,
			oEndDate = event.getParameter("endDate") as Date,
			sStartDate = DateFormat.getDateInstance({ pattern: "yyyy-MM-dd" }).format(oStartDate),
			sEndDate = DateFormat.getDateInstance({ pattern: "yyyy-MM-dd" }).format(oEndDate),
			oAppointment = event.getParameter("appointment"),
			bindingContext = oAppointment?.getBindingContext() as Context,
			sBeginTime = await bindingContext.requestProperty("beginTime"),
			sEndTime = await bindingContext.requestProperty("endTime");

			await bindingContext.setProperty("beginDate", sStartDate);
			await bindingContext.setProperty("endDate", sEndDate);
			await bindingContext.setProperty("startDate", sStartDate.concat("T".concat(sBeginTime)));
			await bindingContext.setProperty("endDate2", sEndDate.concat("T").concat(sEndTime));

	}

} 