"use strict";
(self["webpackChunkParkinggarage"] = self["webpackChunkParkinggarage"] || []).push([["main"],{

/***/ 158:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppRoutingModule": () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _check_in_area_check_in_check_in_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./check-in-area/check-in/check-in.component */ 7728);
/* harmony import */ var _check_out_area_check_out_check_out_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./check-out-area/check-out/check-out.component */ 4465);
/* harmony import */ var _garage_area_garage_garage_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./garage-area/garage/garage.component */ 7885);
/* harmony import */ var _home_area_home_home_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./home-area/home/home.component */ 9754);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 2560);







const routes = [{
  path: "home",
  component: _home_area_home_home_component__WEBPACK_IMPORTED_MODULE_3__.HomeComponent
}, {
  path: "check-in",
  component: _check_in_area_check_in_check_in_component__WEBPACK_IMPORTED_MODULE_0__.CheckInComponent
}, {
  path: "check-out",
  component: _check_out_area_check_out_check_out_component__WEBPACK_IMPORTED_MODULE_1__.CheckOutComponent
}, {
  path: "garage",
  component: _garage_area_garage_garage_component__WEBPACK_IMPORTED_MODULE_2__.GarageComponent
}, {
  path: "",
  redirectTo: "/home",
  pathMatch: "full"
}, {
  path: "**",
  redirectTo: "/home"
}];
class AppRoutingModule {}

AppRoutingModule.ɵfac = function AppRoutingModule_Factory(t) {
  return new (t || AppRoutingModule)();
};

AppRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
  type: AppRoutingModule
});
AppRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule.forRoot(routes), _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
});

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsetNgModuleScope"](AppRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
  });
})();

/***/ }),

/***/ 6747:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppModule": () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/platform-browser */ 4497);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app-routing.module */ 158);
/* harmony import */ var _layout_area_layout_layout_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./layout-area/layout/layout.component */ 4437);
/* harmony import */ var _layout_area_navbar_navbar_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layout-area/navbar/navbar.component */ 1004);
/* harmony import */ var _home_area_banner_banner_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./home-area/banner/banner.component */ 4121);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _home_area_home_home_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./home-area/home/home.component */ 9754);
/* harmony import */ var _check_in_area_check_in_check_in_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./check-in-area/check-in/check-in.component */ 7728);
/* harmony import */ var _check_in_area_check_in_form_check_in_form_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./check-in-area/check-in-form/check-in-form.component */ 3109);
/* harmony import */ var _check_out_area_check_out_check_out_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./check-out-area/check-out/check-out.component */ 4465);
/* harmony import */ var _check_out_area_check_out_form_check_out_form_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./check-out-area/check-out-form/check-out-form.component */ 3778);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/common/http */ 8987);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/platform-browser/animations */ 7146);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/icon */ 7822);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/input */ 8562);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/button */ 4522);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/select */ 7371);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/material/table */ 5288);
/* harmony import */ var _garage_area_garage_garage_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./garage-area/garage/garage.component */ 7885);
/* harmony import */ var _garage_area_garage_table_garage_table_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./garage-area/garage-table/garage-table.component */ 3002);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 2560);











 // Material Ui Imports










class AppModule {}

AppModule.ɵfac = function AppModule_Factory(t) {
  return new (t || AppModule)();
};

AppModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineNgModule"]({
  type: AppModule,
  bootstrap: [_layout_area_layout_layout_component__WEBPACK_IMPORTED_MODULE_1__.LayoutComponent]
});
AppModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineInjector"]({
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__.BrowserModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_14__.HttpClientModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_15__.BrowserAnimationsModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_16__.MatIconModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_17__.MatInputModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_18__.MatButtonModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_19__.MatSelectModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_20__.MatTableModule]
});

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsetNgModuleScope"](AppModule, {
    declarations: [_layout_area_layout_layout_component__WEBPACK_IMPORTED_MODULE_1__.LayoutComponent, _layout_area_navbar_navbar_component__WEBPACK_IMPORTED_MODULE_2__.NavbarComponent, _home_area_banner_banner_component__WEBPACK_IMPORTED_MODULE_3__.BannerComponent, _home_area_home_home_component__WEBPACK_IMPORTED_MODULE_4__.HomeComponent, _check_in_area_check_in_check_in_component__WEBPACK_IMPORTED_MODULE_5__.CheckInComponent, _check_in_area_check_in_form_check_in_form_component__WEBPACK_IMPORTED_MODULE_6__.CheckInFormComponent, _check_out_area_check_out_check_out_component__WEBPACK_IMPORTED_MODULE_7__.CheckOutComponent, _check_out_area_check_out_form_check_out_form_component__WEBPACK_IMPORTED_MODULE_8__.CheckOutFormComponent, _garage_area_garage_garage_component__WEBPACK_IMPORTED_MODULE_9__.GarageComponent, _garage_area_garage_table_garage_table_component__WEBPACK_IMPORTED_MODULE_10__.GarageTableComponent],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__.BrowserModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_14__.HttpClientModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_15__.BrowserAnimationsModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_16__.MatIconModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_17__.MatInputModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_18__.MatButtonModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_19__.MatSelectModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_20__.MatTableModule]
  });
})();

/***/ }),

/***/ 3109:
/*!************************************************************************!*\
  !*** ./src/app/check-in-area/check-in-form/check-in-form.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckInFormComponent": () => (/* binding */ CheckInFormComponent)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var src_app_models_vehicle_vehicle_model__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/models/vehicle/vehicle.model */ 4189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var src_app_services_parking_services_vehicles_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/parking-services/vehicles.service */ 7970);
/* harmony import */ var src_app_services_parking_services_tickets_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/parking-services/tickets.service */ 642);
/* harmony import */ var src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/global-services/notification.service */ 5651);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/icon */ 7822);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/input */ 8562);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/form-field */ 5074);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/button */ 4522);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/select */ 7371);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/core */ 9121);














const _c0 = ["vehicleFormInfo"];

function CheckInFormComponent_mat_error_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your name");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Name length too short");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Phone length too short");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Phone length should be shorter");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_option_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }

  if (rf & 2) {
    const v_r24 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", v_r24);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", v_r24, " ");
  }
}

function CheckInFormComponent_mat_error_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please choose your vehicle");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_option_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }

  if (rf & 2) {
    const t_r25 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", t_r25);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", t_r25, " ");
  }
}

function CheckInFormComponent_mat_error_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please choose your ticket");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your license plate number");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_48_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "License plate length too short");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "License plate should be shorter");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_57_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your vehicle height");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_64_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your vehicle width");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

function CheckInFormComponent_mat_error_71_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Please enter your vehicle length");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}

class CheckInFormComponent {
  constructor(vehiclesService, ticketsService, notificationService) {
    this.vehiclesService = vehiclesService;
    this.ticketsService = ticketsService;
    this.notificationService = notificationService;
    this.vehicle = new src_app_models_vehicle_vehicle_model__WEBPACK_IMPORTED_MODULE_1__.Vehicle(); // setting max number (int32) to let backend check dimensions

    this.maxNumber = 2147483647;
  }

  ngOnInit() {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.vehiclesList = yield _this.vehiclesService.getAllVehiclesNames();
      } catch (err) {
        _this.notificationService.error(err);
      }
    })();
  }

  getAllTickets(vehicleFormInfo) {
    var _this2 = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let selectedVehicleName = vehicleFormInfo.controls['vehicleName'].value;
      console.log(selectedVehicleName);

      if (selectedVehicleName === undefined) {
        return;
      }

      try {
        _this2.ticketsList = yield _this2.ticketsService.getAllTicketNamesByVehicleName(selectedVehicleName);
      } catch (err) {
        _this2.notificationService.error(err);
      }
    })();
  }

  checkIn() {
    var _this3 = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.vehicleFormInfo.valid) {
        _this3.notificationService.error("Please make sure all fields are filled and correct");

        return;
      }

      try {
        const vehicleResponse = yield _this3.vehiclesService.createVehicle(_this3.vehicle);

        _this3.notificationService.success(`Check In Successfully! <br> Vehicle is parking on lot ${vehicleResponse.parkingLot.id}`);
      } catch (err) {
        _this3.notificationService.error(err);
      }
    })();
  }

}

CheckInFormComponent.ɵfac = function CheckInFormComponent_Factory(t) {
  return new (t || CheckInFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_services_parking_services_vehicles_service__WEBPACK_IMPORTED_MODULE_2__.VehiclesService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_services_parking_services_tickets_service__WEBPACK_IMPORTED_MODULE_3__.TicketsService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_4__.NotificationService));
};

CheckInFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
  type: CheckInFormComponent,
  selectors: [["app-check-in-form"]],
  viewQuery: function CheckInFormComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
    }

    if (rf & 2) {
      let _t;

      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.vehicleFormInfo = _t.first);
    }
  },
  decls: 77,
  vars: 26,
  consts: [[1, "check-in-container"], [3, "submit"], ["vehicleFormInfo", "ngForm"], [1, "center"], ["matInput", "", "type", "text", "name", "name", "minlength", "3", "maxlength", "20", "required", "", 3, "ngModel", "ngModelChange"], ["nameInfo", "ngModel"], [4, "ngIf"], ["matInput", "", "type", "text", "name", "phone", "minlength", "9", "maxlength", "15", "required", "", 3, "ngModel", "ngModelChange"], ["phoneInfo", "ngModel"], ["appearance", "fill"], ["name", "vehicleName", "required", "", 3, "ngModel", "selectionChange", "ngModelChange"], ["vehicleNameInfo", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["name", "ticket", "required", "", 3, "ngModel", "ngModelChange"], ["ticketInfo", "ngModel"], ["matInput", "", "type", "text", "name", "licensePlateId", "minlength", "4", "maxlength", "10", "required", "", 3, "ngModel", "ngModelChange"], ["licensePlateIdInfo", "ngModel"], ["matInput", "", "type", "number", "name", "height", "required", "", 3, "max", "ngModel", "ngModelChange"], ["heightInfo", "ngModel"], ["matInput", "", "type", "number", "name", "width", "required", "", 3, "max", "ngModel", "ngModelChange"], ["widthInfo", "ngModel"], ["matInput", "", "type", "number", "name", "length", "required", "", 3, "max", "ngModel", "ngModelChange"], ["lengthInfo", "ngModel"], ["mat-stroked-button", "", 1, "check-in-button"], [3, "value"]],
  template: function CheckInFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 0)(1, "form", 1, 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("submit", function CheckInFormComponent_Template_form_submit_1_listener() {
        return ctx.checkIn();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "h2", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, "Check In");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "mat-form-field")(6, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7, "Name");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "input", 4, 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_8_listener($event) {
        return ctx.vehicle.name = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](10, CheckInFormComponent_mat_error_10_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](11, CheckInFormComponent_mat_error_11_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](12, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "mat-form-field")(14, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](15, "Phone");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](16, "input", 7, 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_16_listener($event) {
        return ctx.vehicle.phone = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](18, CheckInFormComponent_mat_error_18_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](19, CheckInFormComponent_mat_error_19_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](20, CheckInFormComponent_mat_error_20_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](21, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "mat-form-field", 9)(23, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](24, "Vehicle");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](25, "mat-select", 10, 11);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("selectionChange", function CheckInFormComponent_Template_mat_select_selectionChange_25_listener() {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r26);

        const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](2);

        return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx.getAllTickets(_r0));
      })("ngModelChange", function CheckInFormComponent_Template_mat_select_ngModelChange_25_listener($event) {
        return ctx.vehicleName = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](27, "mat-option");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](28, "--");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](29, CheckInFormComponent_mat_option_29_Template, 2, 2, "mat-option", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](30, CheckInFormComponent_mat_error_30_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](31, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](32, "mat-form-field", 9)(33, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](34, "Ticket");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](35, "mat-select", 13, 14);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_mat_select_ngModelChange_35_listener($event) {
        return ctx.vehicle.ticket = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](37, "mat-option");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](38, "--");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](39, CheckInFormComponent_mat_option_39_Template, 2, 2, "mat-option", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](40, CheckInFormComponent_mat_error_40_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](41, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](42, "mat-form-field")(43, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](44, "License Plate Number");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](45, "input", 15, 16);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_45_listener($event) {
        return ctx.vehicle.licensePlateId = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](47, CheckInFormComponent_mat_error_47_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](48, CheckInFormComponent_mat_error_48_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](49, CheckInFormComponent_mat_error_49_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](50, "br")(51, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](52, "mat-form-field")(53, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](54, "Height");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](55, "input", 17, 18);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_55_listener($event) {
        return ctx.vehicle.height = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](57, CheckInFormComponent_mat_error_57_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](58, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](59, "mat-form-field")(60, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](61, "Width");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](62, "input", 19, 20);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_62_listener($event) {
        return ctx.vehicle.width = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](64, CheckInFormComponent_mat_error_64_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](65, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](66, "mat-form-field")(67, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](68, "Length");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](69, "input", 21, 22);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function CheckInFormComponent_Template_input_ngModelChange_69_listener($event) {
        return ctx.vehicle.length = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](71, CheckInFormComponent_mat_error_71_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](72, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](73, "button", 23)(74, "mat-icon");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](75, "check");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](76, " Check In ");
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    }

    if (rf & 2) {
      const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](9);

      const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](17);

      const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](26);

      const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](36);

      const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](46);

      const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](56);

      const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](63);

      const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](70);

      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](8);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.name);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.minlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.phone);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r4.errors == null ? null : _r4.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.minlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.maxlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicleName);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx.vehiclesList);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r8.errors == null ? null : _r8.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.ticket);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx.ticketsList);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r11.errors == null ? null : _r11.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.licensePlateId);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r14.errors == null ? null : _r14.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r14.errors == null ? null : _r14.errors.minlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r14.errors == null ? null : _r14.errors.maxlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate"]("max", ctx.maxNumber);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.height);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r18.errors == null ? null : _r18.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate"]("max", ctx.maxNumber);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.width);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r20.errors == null ? null : _r20.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate"]("max", ctx.maxNumber);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.vehicle.length);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", _r22.errors == null ? null : _r22.errors.required);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.MinLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.MaxValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgForm, _angular_material_icon__WEBPACK_IMPORTED_MODULE_8__.MatIcon, _angular_material_input__WEBPACK_IMPORTED_MODULE_9__.MatInput, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_10__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_10__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_10__.MatError, _angular_material_button__WEBPACK_IMPORTED_MODULE_11__.MatButton, _angular_material_select__WEBPACK_IMPORTED_MODULE_12__.MatSelect, _angular_material_core__WEBPACK_IMPORTED_MODULE_13__.MatOption],
  styles: [".check-in-container[_ngcontent-%COMP%] {\r\n    width: 500px;\r\n    height: 780px;\r\n    display: flex;\r\n    justify-content: center;\r\n    align-items: center;\r\n    background-color: white;\r\n    border-radius: 10px;\r\n    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.2), 0 5px 5px 0 rgba(0, 0, 0, 0.24);\r\n}\r\n\r\n.check-in-button[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    left: 15%;\r\n}\r\n\r\n.center[_ngcontent-%COMP%] {\r\n    text-align: center;\r\n    margin-bottom: 15px;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY2hlY2staW4tYXJlYS9jaGVjay1pbi1mb3JtL2NoZWNrLWluLWZvcm0uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLFlBQVk7SUFDWixhQUFhO0lBQ2IsYUFBYTtJQUNiLHVCQUF1QjtJQUN2QixtQkFBbUI7SUFDbkIsdUJBQXVCO0lBQ3ZCLG1CQUFtQjtJQUNuQiwwRUFBMEU7QUFDOUU7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsU0FBUztBQUNiOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLG1CQUFtQjtBQUN2QiIsInNvdXJjZXNDb250ZW50IjpbIi5jaGVjay1pbi1jb250YWluZXIge1xyXG4gICAgd2lkdGg6IDUwMHB4O1xyXG4gICAgaGVpZ2h0OiA3ODBweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDAgMjBweCAwIHJnYmEoMCwgMCwgMCwgMC4yKSwgMCA1cHggNXB4IDAgcmdiYSgwLCAwLCAwLCAwLjI0KTtcclxufVxyXG5cclxuLmNoZWNrLWluLWJ1dHRvbiB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBsZWZ0OiAxNSU7XHJcbn1cclxuXHJcbi5jZW50ZXIge1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTVweDtcclxufSJdLCJzb3VyY2VSb290IjoiIn0= */"]
});

/***/ }),

/***/ 7728:
/*!**************************************************************!*\
  !*** ./src/app/check-in-area/check-in/check-in.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckInComponent": () => (/* binding */ CheckInComponent)
/* harmony export */ });
/* harmony import */ var src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/services/global-services/design-services/gsap-wrapper */ 2155);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _check_in_form_check_in_form_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../check-in-form/check-in-form.component */ 3109);



const _c0 = ["appCheckIn"];
class CheckInComponent {
  constructor() {}

  ngOnInit() {}

  ngAfterViewInit() {
    let gsapWrapper = new src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__.GsapWrapper();
    gsapWrapper.fadeIn(this.appCheckIn.nativeElement);
  }

}

CheckInComponent.ɵfac = function CheckInComponent_Factory(t) {
  return new (t || CheckInComponent)();
};

CheckInComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: CheckInComponent,
  selectors: [["app-check-in"]],
  viewQuery: function CheckInComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
    }

    if (rf & 2) {
      let _t;

      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.appCheckIn = _t.first);
    }
  },
  decls: 4,
  vars: 0,
  consts: [[1, "background"], [1, "container"], ["appCheckIn", ""]],
  template: function CheckInComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1, 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "app-check-in-form");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    }
  },
  dependencies: [_check_in_form_check_in_form_component__WEBPACK_IMPORTED_MODULE_1__.CheckInFormComponent],
  styles: [".container[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 50px;\r\n    width: 100%;\r\n    height: 90%; \r\n    display: flex;\r\n    justify-content: space-around; \r\n    max-width: 60%;\r\n    left: 20%;\r\n    margin: auto;\r\n    align-items: center;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY2hlY2staW4tYXJlYS9jaGVjay1pbi9jaGVjay1pbi5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksa0JBQWtCO0lBQ2xCLFNBQVM7SUFDVCxXQUFXO0lBQ1gsV0FBVztJQUNYLGFBQWE7SUFDYiw2QkFBNkI7SUFDN0IsY0FBYztJQUNkLFNBQVM7SUFDVCxZQUFZO0lBQ1osbUJBQW1CO0FBQ3ZCIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbnRhaW5lciB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDUwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogOTAlOyBcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDsgXHJcbiAgICBtYXgtd2lkdGg6IDYwJTtcclxuICAgIGxlZnQ6IDIwJTtcclxuICAgIG1hcmdpbjogYXV0bztcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
});

/***/ }),

/***/ 3778:
/*!***************************************************************************!*\
  !*** ./src/app/check-out-area/check-out-form/check-out-form.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckOutFormComponent": () => (/* binding */ CheckOutFormComponent)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var src_app_services_parking_services_vehicles_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/services/parking-services/vehicles.service */ 7970);
/* harmony import */ var src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/global-services/notification.service */ 5651);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/icon */ 7822);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/input */ 8562);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/form-field */ 5074);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/button */ 4522);











function CheckOutFormComponent_mat_error_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Please enter your license plate number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}

function CheckOutFormComponent_mat_error_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "License plate length too short");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}

function CheckOutFormComponent_mat_error_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "License plate should be shorter");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}

class CheckOutFormComponent {
  constructor(vehiclesService, notificationService) {
    this.vehiclesService = vehiclesService;
    this.notificationService = notificationService;
  }

  ngOnInit() {}

  checkOut() {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this.vehiclesService.deleteVehicle(_this.licensePlateId);

        _this.notificationService.success(`Check Out Successfully!`);
      } catch (err) {
        _this.notificationService.error(err);
      }
    })();
  }

}

CheckOutFormComponent.ɵfac = function CheckOutFormComponent_Factory(t) {
  return new (t || CheckOutFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_services_parking_services_vehicles_service__WEBPACK_IMPORTED_MODULE_1__.VehiclesService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService));
};

CheckOutFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: CheckOutFormComponent,
  selectors: [["app-check-out-form"]],
  decls: 20,
  vars: 4,
  consts: [[1, "check-out-container"], [3, "submit"], ["vehicleFormInfo", "ngForm"], [1, "center"], ["matInput", "", "type", "text", "name", "licensePlateId", "minlength", "4", "maxlength", "10", "required", "", 3, "ngModel", "ngModelChange"], ["licensePlateIdInfo", "ngModel"], [4, "ngIf"], ["mat-stroked-button", "", 1, "check-out-button"]],
  template: function CheckOutFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "form", 1, 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("submit", function CheckOutFormComponent_Template_form_submit_1_listener() {
        return ctx.checkOut();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "h2", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Check Out");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "mat-form-field")(7, "mat-label");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, "License Plate Number");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "input", 4, 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function CheckOutFormComponent_Template_input_ngModelChange_9_listener($event) {
        return ctx.licensePlateId = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](11, CheckOutFormComponent_mat_error_11_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](12, CheckOutFormComponent_mat_error_12_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, CheckOutFormComponent_mat_error_13_Template, 2, 0, "mat-error", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](14, "br")(15, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "button", 7)(17, "mat-icon");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "cancel");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, " Check Out ");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    }

    if (rf & 2) {
      const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](10);

      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.licensePlateId);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.required);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.minlength);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", _r1.errors == null ? null : _r1.errors.maxlength);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.MinLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgForm, _angular_material_icon__WEBPACK_IMPORTED_MODULE_6__.MatIcon, _angular_material_input__WEBPACK_IMPORTED_MODULE_7__.MatInput, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatError, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatButton],
  styles: [".check-out-container[_ngcontent-%COMP%] {\r\n    width: 500px;\r\n    height: 250px;\r\n    display: flex;\r\n    justify-content: center;\r\n    align-items: center;\r\n    background-color: white;\r\n    border-radius: 10px;\r\n    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.2), 0 5px 5px 0 rgba(0, 0, 0, 0.24);\r\n}\r\n\r\n.check-out-button[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    left: 15%;\r\n}\r\n\r\n.center[_ngcontent-%COMP%] {\r\n    text-align: center;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY2hlY2stb3V0LWFyZWEvY2hlY2stb3V0LWZvcm0vY2hlY2stb3V0LWZvcm0uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLFlBQVk7SUFDWixhQUFhO0lBQ2IsYUFBYTtJQUNiLHVCQUF1QjtJQUN2QixtQkFBbUI7SUFDbkIsdUJBQXVCO0lBQ3ZCLG1CQUFtQjtJQUNuQiwwRUFBMEU7QUFDOUU7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsU0FBUztBQUNiOztBQUVBO0lBQ0ksa0JBQWtCO0FBQ3RCIiwic291cmNlc0NvbnRlbnQiOlsiLmNoZWNrLW91dC1jb250YWluZXIge1xyXG4gICAgd2lkdGg6IDUwMHB4O1xyXG4gICAgaGVpZ2h0OiAyNTBweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDAgMjBweCAwIHJnYmEoMCwgMCwgMCwgMC4yKSwgMCA1cHggNXB4IDAgcmdiYSgwLCAwLCAwLCAwLjI0KTtcclxufVxyXG5cclxuLmNoZWNrLW91dC1idXR0b24ge1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgbGVmdDogMTUlO1xyXG59XHJcblxyXG4uY2VudGVyIHtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxufSJdLCJzb3VyY2VSb290IjoiIn0= */"]
});

/***/ }),

/***/ 4465:
/*!*****************************************************************!*\
  !*** ./src/app/check-out-area/check-out/check-out.component.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckOutComponent": () => (/* binding */ CheckOutComponent)
/* harmony export */ });
/* harmony import */ var src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/services/global-services/design-services/gsap-wrapper */ 2155);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _check_out_form_check_out_form_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../check-out-form/check-out-form.component */ 3778);



const _c0 = ["appCheckOut"];
class CheckOutComponent {
  constructor() {}

  ngOnInit() {}

  ngAfterViewInit() {
    let gsapWrapper = new src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__.GsapWrapper();
    gsapWrapper.fadeIn(this.appCheckOut.nativeElement);
  }

}

CheckOutComponent.ɵfac = function CheckOutComponent_Factory(t) {
  return new (t || CheckOutComponent)();
};

CheckOutComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: CheckOutComponent,
  selectors: [["app-check-out"]],
  viewQuery: function CheckOutComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
    }

    if (rf & 2) {
      let _t;

      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.appCheckOut = _t.first);
    }
  },
  decls: 4,
  vars: 0,
  consts: [[1, "background"], [1, "container"], ["appCheckOut", ""]],
  template: function CheckOutComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1, 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "app-check-out-form");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    }
  },
  dependencies: [_check_out_form_check_out_form_component__WEBPACK_IMPORTED_MODULE_1__.CheckOutFormComponent],
  styles: [".container[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 40px;\r\n    width: 100%;\r\n    height: 45%; \r\n    display: flex;\r\n    justify-content: space-around; \r\n    max-width: 60%;\r\n    left: 20%;\r\n    margin: auto;\r\n    align-items: center;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY2hlY2stb3V0LWFyZWEvY2hlY2stb3V0L2NoZWNrLW91dC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksa0JBQWtCO0lBQ2xCLFNBQVM7SUFDVCxXQUFXO0lBQ1gsV0FBVztJQUNYLGFBQWE7SUFDYiw2QkFBNkI7SUFDN0IsY0FBYztJQUNkLFNBQVM7SUFDVCxZQUFZO0lBQ1osbUJBQW1CO0FBQ3ZCIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbnRhaW5lciB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDQwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogNDUlOyBcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDsgXHJcbiAgICBtYXgtd2lkdGg6IDYwJTtcclxuICAgIGxlZnQ6IDIwJTtcclxuICAgIG1hcmdpbjogYXV0bztcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbn1cclxuXHJcblxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
});

/***/ }),

/***/ 3002:
/*!********************************************************************!*\
  !*** ./src/app/garage-area/garage-table/garage-table.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GarageTableComponent": () => (/* binding */ GarageTableComponent)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var src_app_services_parking_services_parking_lots_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/services/parking-services/parking-lots.service */ 7296);
/* harmony import */ var src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/global-services/notification.service */ 5651);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/table */ 5288);






function GarageTableComponent_th_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Lot ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}

function GarageTableComponent_td_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }

  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", element_r6.id, " ");
  }
}

function GarageTableComponent_th_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " LicensePlateId ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}

function GarageTableComponent_td_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }

  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", element_r7.licensePlateId, " ");
  }
}

function GarageTableComponent_tr_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "tr", 9);
  }
}

function GarageTableComponent_tr_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "tr", 10);
  }
}

class GarageTableComponent {
  constructor(parkingLotsService, notificationService) {
    this.parkingLotsService = parkingLotsService;
    this.notificationService = notificationService;
    this.displayedColumns = ['Id', 'LicensePlateId'];
  }

  ngOnInit() {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.parkingLotsList = yield _this.parkingLotsService.getAllParkingLots();
      } catch (err) {
        _this.notificationService.error(err);
      }
    })();
  }

}

GarageTableComponent.ɵfac = function GarageTableComponent_Factory(t) {
  return new (t || GarageTableComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_services_parking_services_parking_lots_service__WEBPACK_IMPORTED_MODULE_1__.ParkingLotsService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_services_global_services_notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService));
};

GarageTableComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: GarageTableComponent,
  selectors: [["app-garage-table"]],
  decls: 9,
  vars: 3,
  consts: [["mat-table", "", 1, "mat-elevation-z8", 3, "dataSource"], ["matColumnDef", "Id"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "LicensePlateId"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""]],
  template: function GarageTableComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "table", 0);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](1, 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, GarageTableComponent_th_2_Template, 2, 0, "th", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, GarageTableComponent_td_3_Template, 2, 1, "td", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](4, 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](5, GarageTableComponent_th_5_Template, 2, 0, "th", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](6, GarageTableComponent_td_6_Template, 2, 1, "td", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, GarageTableComponent_tr_7_Template, 1, 0, "tr", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](8, GarageTableComponent_tr_8_Template, 1, 0, "tr", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    }

    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("dataSource", ctx.parkingLotsList);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](7);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("matHeaderRowDef", ctx.displayedColumns);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("matRowDefColumns", ctx.displayedColumns);
    }
  },
  dependencies: [_angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_4__.MatRow],
  styles: ["table[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n.mat-header-cell[_ngcontent-%COMP%] {\r\n    font-size: 18px; \r\n    font-weight: 700;\r\n    text-align: center;\r\n}\r\n\r\n.mat-cell[_ngcontent-%COMP%] {\r\n  font-size: 16px;\r\n  text-align: center;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvZ2FyYWdlLWFyZWEvZ2FyYWdlLXRhYmxlL2dhcmFnZS10YWJsZS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBVztBQUNiOztBQUVBO0lBQ0ksZUFBZTtJQUNmLGdCQUFnQjtJQUNoQixrQkFBa0I7QUFDdEI7O0FBRUE7RUFDRSxlQUFlO0VBQ2Ysa0JBQWtCO0FBQ3BCIiwic291cmNlc0NvbnRlbnQiOlsidGFibGUge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4ubWF0LWhlYWRlci1jZWxsIHtcclxuICAgIGZvbnQtc2l6ZTogMThweDsgXHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG59XHJcblxyXG4ubWF0LWNlbGwge1xyXG4gIGZvbnQtc2l6ZTogMTZweDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
});

/***/ }),

/***/ 7885:
/*!********************************************************!*\
  !*** ./src/app/garage-area/garage/garage.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GarageComponent": () => (/* binding */ GarageComponent)
/* harmony export */ });
/* harmony import */ var src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/services/global-services/design-services/gsap-wrapper */ 2155);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _garage_table_garage_table_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../garage-table/garage-table.component */ 3002);



const _c0 = ["appGarage"];
class GarageComponent {
  constructor() {}

  ngAfterViewInit() {
    let gsapWrapper = new src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__.GsapWrapper();
    gsapWrapper.fadeIn(this.appGarage.nativeElement);
  }

}

GarageComponent.ɵfac = function GarageComponent_Factory(t) {
  return new (t || GarageComponent)();
};

GarageComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: GarageComponent,
  selectors: [["app-garage"]],
  viewQuery: function GarageComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
    }

    if (rf & 2) {
      let _t;

      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.appGarage = _t.first);
    }
  },
  decls: 4,
  vars: 0,
  consts: [[1, "background"], [1, "container"], ["appGarage", ""]],
  template: function GarageComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1, 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "app-garage-table");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    }
  },
  dependencies: [_garage_table_garage_table_component__WEBPACK_IMPORTED_MODULE_1__.GarageTableComponent],
  styles: [".container[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 150px;\r\n    width: 60%;\r\n    height: 70vh;\r\n    justify-content: space-around;\r\n    max-width: 55%;\r\n    left: 23.5%;\r\n    margin: auto;\r\n    overflow: auto;\r\n    border-radius: 10px;\r\n    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.2), 0 5px 5px 0 rgba(0, 0, 0, 0.24);\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvZ2FyYWdlLWFyZWEvZ2FyYWdlL2dhcmFnZS5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksa0JBQWtCO0lBQ2xCLFVBQVU7SUFDVixVQUFVO0lBQ1YsWUFBWTtJQUNaLDZCQUE2QjtJQUM3QixjQUFjO0lBQ2QsV0FBVztJQUNYLFlBQVk7SUFDWixjQUFjO0lBQ2QsbUJBQW1CO0lBQ25CLDBFQUEwRTtBQUM5RSIsInNvdXJjZXNDb250ZW50IjpbIi5jb250YWluZXIge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxNTBweDtcclxuICAgIHdpZHRoOiA2MCU7XHJcbiAgICBoZWlnaHQ6IDcwdmg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDtcclxuICAgIG1heC13aWR0aDogNTUlO1xyXG4gICAgbGVmdDogMjMuNSU7XHJcbiAgICBtYXJnaW46IGF1dG87XHJcbiAgICBvdmVyZmxvdzogYXV0bztcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDAgMjBweCAwIHJnYmEoMCwgMCwgMCwgMC4yKSwgMCA1cHggNXB4IDAgcmdiYSgwLCAwLCAwLCAwLjI0KTtcclxufVxyXG5cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
});

/***/ }),

/***/ 4121:
/*!******************************************************!*\
  !*** ./src/app/home-area/banner/banner.component.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BannerComponent": () => (/* binding */ BannerComponent)
/* harmony export */ });
/* harmony import */ var src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/services/global-services/design-services/gsap-wrapper */ 2155);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 124);



const _c0 = ["appBannerText"];
class BannerComponent {
  ngAfterViewInit() {
    let gsapWrapper = new src_app_services_global_services_design_services_gsap_wrapper__WEBPACK_IMPORTED_MODULE_0__.GsapWrapper();
    gsapWrapper.fadeUp(this.appBannerText.nativeElement);
  }

}

BannerComponent.ɵfac = function BannerComponent_Factory(t) {
  return new (t || BannerComponent)();
};

BannerComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
  type: BannerComponent,
  selectors: [["app-banner"]],
  viewQuery: function BannerComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
    }

    if (rf & 2) {
      let _t;

      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.appBannerText = _t.first);
    }
  },
  decls: 8,
  vars: 0,
  consts: [[1, "banner-area"], [1, "banner-text"], ["appBannerText", ""], ["routerLink", "/check-in"]],
  template: function BannerComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1, 2)(3, "h2");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Parking Garage");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div")(6, "a", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Check In");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    }
  },
  dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterLink],
  styles: [".banner-area[_ngcontent-%COMP%] {\r\n    background: url('parking.jpeg');\r\n    -webkit-background-size: cover;\r\n    background-position: center center;\r\n    height: 100vh;\r\n}\r\n\r\n.banner-text[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: 50%;\r\n    transform: translate(-50%, -50%);\r\n    text-align: center;\r\n}\r\n\r\n.banner-text[_ngcontent-%COMP%] {\r\n    font-family: 'Poppins', sans-serif;\r\n    font-size: 20px;\r\n}\r\n\r\n.banner-text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\r\n    text-decoration: none;\r\n    background: #262626;\r\n    padding: 15px 30px;\r\n    display: inline-block;\r\n    margin-top: 20px;\r\n    border-radius: 50px;\r\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvaG9tZS1hcmVhL2Jhbm5lci9iYW5uZXIuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLCtCQUE2QztJQUM3Qyw4QkFBOEI7SUFDOUIsa0NBQWtDO0lBQ2xDLGFBQWE7QUFDakI7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsUUFBUTtJQUNSLFNBQVM7SUFDVCxnQ0FBZ0M7SUFDaEMsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksa0NBQWtDO0lBQ2xDLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxxQkFBcUI7SUFDckIsbUJBQW1CO0lBQ25CLGtCQUFrQjtJQUNsQixxQkFBcUI7SUFDckIsZ0JBQWdCO0lBQ2hCLG1CQUFtQjtBQUN2QiIsInNvdXJjZXNDb250ZW50IjpbIi5iYW5uZXItYXJlYSB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoLi4vLi4vLi4vYXNzZXRzL3BhcmtpbmcuanBlZyk7XHJcbiAgICAtd2Via2l0LWJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXIgY2VudGVyO1xyXG4gICAgaGVpZ2h0OiAxMDB2aDtcclxufVxyXG5cclxuLmJhbm5lci10ZXh0IHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogNTAlO1xyXG4gICAgbGVmdDogNTAlO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuXHJcbi5iYW5uZXItdGV4dCB7XHJcbiAgICBmb250LWZhbWlseTogJ1BvcHBpbnMnLCBzYW5zLXNlcmlmO1xyXG4gICAgZm9udC1zaXplOiAyMHB4O1xyXG59XHJcblxyXG4uYmFubmVyLXRleHQgYSB7XHJcbiAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMjYyNjI2O1xyXG4gICAgcGFkZGluZzogMTVweCAzMHB4O1xyXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwcHg7XHJcbn1cclxuXHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
});

/***/ }),

/***/ 9754:
/*!**************************************************!*\
  !*** ./src/app/home-area/home/home.component.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HomeComponent": () => (/* binding */ HomeComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _banner_banner_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../banner/banner.component */ 4121);


class HomeComponent {
  constructor() {}

}

HomeComponent.ɵfac = function HomeComponent_Factory(t) {
  return new (t || HomeComponent)();
};

HomeComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
  type: HomeComponent,
  selectors: [["app-home"]],
  decls: 1,
  vars: 0,
  template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "app-banner");
    }
  },
  dependencies: [_banner_banner_component__WEBPACK_IMPORTED_MODULE_0__.BannerComponent],
  styles: ["\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
});

/***/ }),

/***/ 4437:
/*!********************************************************!*\
  !*** ./src/app/layout-area/layout/layout.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LayoutComponent": () => (/* binding */ LayoutComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../navbar/navbar.component */ 1004);



class LayoutComponent {}

LayoutComponent.ɵfac = function LayoutComponent_Factory(t) {
  return new (t || LayoutComponent)();
};

LayoutComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
  type: LayoutComponent,
  selectors: [["app-layout"]],
  decls: 5,
  vars: 0,
  template: function LayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div")(1, "header");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "app-navbar");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "main");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "router-outlet");
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    }
  },
  dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterOutlet, _navbar_navbar_component__WEBPACK_IMPORTED_MODULE_0__.NavbarComponent],
  styles: ["\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
});

/***/ }),

/***/ 1004:
/*!********************************************************!*\
  !*** ./src/app/layout-area/navbar/navbar.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NavbarComponent": () => (/* binding */ NavbarComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 124);



class NavbarComponent {
  constructor() {
    this.navbarStatus = 1;
  }

  ngOnInit() {}

}

NavbarComponent.ɵfac = function NavbarComponent_Factory(t) {
  return new (t || NavbarComponent)();
};

NavbarComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
  type: NavbarComponent,
  selectors: [["app-navbar"]],
  decls: 17,
  vars: 1,
  consts: [[3, "ngClass"], [1, "logo"], ["routerLink", "/home"], ["src", "assets/logo1.png", "alt", ""], ["routerLink", "/check-in"], ["routerLink", "/check-out"], ["routerLink", "/garage"]],
  template: function NavbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "a", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "img", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li")(6, "a", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Home");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "li")(9, "a", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Check In");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li")(12, "a", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Check Out");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "li")(15, "a", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Garage");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
    }

    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx.navbarStatus == 0 ? "menu-area" : "menu-area cursor-nav");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterLink],
  styles: ["\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
});

/***/ }),

/***/ 4189:
/*!*************************************************!*\
  !*** ./src/app/models/vehicle/vehicle.model.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Vehicle": () => (/* binding */ Vehicle)
/* harmony export */ });
class Vehicle {}

/***/ }),

/***/ 2155:
/*!**************************************************************************!*\
  !*** ./src/app/services/global-services/design-services/gsap-wrapper.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GsapWrapper": () => (/* binding */ GsapWrapper)
/* harmony export */ });
/* harmony import */ var gsap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! gsap */ 7707);
/* harmony import */ var gsap_all__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! gsap/all */ 6554);
/* harmony import */ var gsap_all__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! gsap/all */ 1573);
/* harmony import */ var gsap_all__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! gsap/all */ 3954);

 // Force plugin registrations to not get dropped during build

gsap__WEBPACK_IMPORTED_MODULE_0__.gsap.registerPlugin(gsap_all__WEBPACK_IMPORTED_MODULE_1__["default"], gsap_all__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger, gsap_all__WEBPACK_IMPORTED_MODULE_3__.ScrollToPlugin);
class GsapWrapper {
  constructor() {
    this.timeline = gsap__WEBPACK_IMPORTED_MODULE_0__.gsap.timeline();
  }

  onComplete(callBackFunction) {
    this.timeline = this.timeline.to(window, 0, {
      onComplete: callBackFunction
    });
    return this;
  }

  fromTo(targets, vars, position) {
    this.timeline = this.timeline.fromTo(targets, vars, position);
    this.lastSelector = targets;
    return this;
  }

  from(targets, vars, position) {
    this.timeline = this.timeline.from(targets, vars, position);
    this.lastSelector = targets;
    return this;
  }

  to(targets, vars, position) {
    this.timeline = this.timeline.to(targets, vars, position);
    this.lastSelector = targets;
    return this;
  }

  moveLeftToRight(selector) {
    this.timeline = this.timeline.to(selector, {
      duration: 1,
      x: 100
    });
    this.lastSelector = selector;
    return this;
  }

  fadeDown(selector) {
    this.timeline = this.timeline.from(selector, {
      opacity: 0,
      duration: 1,
      y: -50
    });
    this.lastSelector = selector;
    return this;
  }

  fadeUp(selector) {
    this.timeline = this.timeline.from(selector, {
      opacity: 0,
      duration: 1,
      y: 30
    });
    this.lastSelector = selector;
    return this;
  }

  fadeRightToLeft(selector) {
    this.timeline = this.timeline.from(selector, {
      backgroundPosition: '200px 0px',
      opacity: 0,
      duration: 1,
      x: 100
    });
    this.lastSelector = selector;
    return this;
  }

  fadeOut(selector) {
    this.timeline = this.timeline.to(selector, {
      opacity: 0,
      duration: 0.5
    });
    this.lastSelector = selector;
    return this;
  }

  fadeIn(selector) {
    this.timeline = this.timeline.to(selector, {
      opacity: 0,
      duration: 0
    }).to(selector, {
      opacity: 1,
      duration: 0.5
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * NOTE: This method adds an <i>attribute</i> to the HTML element, and NOT
   * to the CSS file.
   *
   * For example:
   * when providing a 'cssBackgroundColor' parameter of 'black' this will
   * result with:
   * <pre>
   *    <code>style="background-color: black;"</code>
   * </pre>
   *
   * @param selector for the element.
   * @param cssBackgroundColor the color for the CSS rule of:
   *                           'background-color'.
   * @return this GsapWrapper.
   */


  transitionBackgroundColorViaHTMLStyle(selector, cssBackgroundColor) {
    this.timeline = this.timeline.to(selector, {
      duration: 1,
      backgroundColor: cssBackgroundColor
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Special `stagger` for a collection of `selector` elements.
   *
   * @param selector for a collection of elements.
   * @returns {*} this GsapWrapper
   */


  staggerDown(selector) {
    this.timeline = this.timeline.from(selector, {
      opacity: 0,
      duration: 1,
      y: -50,
      stagger: 0.6
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Special `stagger` for a collection of `selector` elements.
   *
   * Note: enable `markers` to debug.
   * @param selector for a collection of elements.
   * @returns {*} this GsapWrapper
   */


  staggerScrollTriggerLeftToRight(selector) {
    this.timeline = this.timeline.to(selector, {
      stagger: 0.2,
      duration: 2,
      x: 500,
      ease: "linear",
      scrollTrigger: {
        trigger: selector,
        // markers: true,
        start: "top: 75%",
        end: "bottom: 25%",
        scrub: 4
      }
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Special `stagger` for a collection of `selector` elements.
   *
   * Note: enable `markers` to debug.
   * @param selector for a collection of elements.
   * @returns {*} this GsapWrapper
   */


  staggerScrollTriggerFadeInRightToLeft(selector) {
    this.timeline = this.timeline.from(selector, {
      stagger: 0.2,
      opacity: 0,
      duration: 0.5,
      x: 50,
      ease: "linear",
      scrollTrigger: {
        trigger: selector,
        // markers: true,
        start: "top: 75%",
        end: "bottom: 45%",
        scrub: 4
      }
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Special `stagger` for a collection of `selector` elements.
   *
   * Note: enable `markers` to debug.
   * @param selector for a collection of elements.
   * @returns {*} this GsapWrapper
   */


  staggerScrollTriggerFadeInLeftToRightWithRotate(selector) {
    this.timeline = this.timeline.from(selector, {
      stagger: 0,
      opacity: 0,
      duration: 0.2,
      x: -100,
      rotate: 7,
      ease: "back",
      scrollTrigger: {
        trigger: selector,
        // markers: true,
        start: "top: 100%",
        end: "bottom: 80%",
        scrub: 5
      }
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Start the animation when `selector` enters the viewport (once).
   * Note: enable `markers` to debug.
   */


  scrollTriggerLeftToRight(selector) {
    this.timeline = this.timeline.to(selector, {
      duration: 2,
      x: 500,
      ease: "linear",
      scrollTrigger: {
        trigger: selector,
        // markers: true,
        start: "top: 75%",
        end: "bottom: 25%",
        scrub: 4
      }
    });
    this.lastSelector = selector;
    return this;
  }
  /**
   * Start the animation when `selector` enters the viewport (once).
   * Note: enable `markers` to debug.
   */


  scrollTriggerLeftToRightModerate(selector) {
    this.timeline = this.timeline.to(selector, {
      duration: 0.5,
      x: 100,
      ease: "linear",
      scrollTrigger: {
        trigger: selector,
        // markers: true,
        start: "top: 0",
        end: "bottom: 25%",
        scrub: 4
      }
    });
    this.lastSelector = selector;
    return this;
  }

  scrollToElementById(elementIdToScrollTo) {
    this.timeline = this.timeline.to(window, {
      duration: 1,
      scrollTo: `#${elementIdToScrollTo}`
    });
    this.lastSelector = window;
    return this;
  }

  scrollToHeight(height) {
    this.timeline = this.timeline.to(window, {
      duration: 1,
      scrollTo: height
    });
    this.lastSelector = window;
    return this;
  }

}

/***/ }),

/***/ 4123:
/*!*****************************************************************!*\
  !*** ./src/app/services/global-services/environment.service.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnvironmentService": () => (/* binding */ EnvironmentService)
/* harmony export */ });
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 2340);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2560);


class EnvironmentService {
  constructor() {
    this.vehiclesUrl = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiServerUrl}` + '/api/vehicles';
    this.ticketsUrl = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiServerUrl}` + '/api/tickets';
    this.parkingLotsUrl = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiServerUrl}` + '/api/parkinglots';
  }

}

EnvironmentService.ɵfac = function EnvironmentService_Factory(t) {
  return new (t || EnvironmentService)();
};

EnvironmentService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
  token: EnvironmentService,
  factory: EnvironmentService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 7050:
/*!************************************************************!*\
  !*** ./src/app/services/global-services/errors.service.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ErrorsService": () => (/* binding */ ErrorsService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2560);

class ErrorsService {
  getError(err) {
    if (typeof err === "string") {
      // err = one string from a 401.
      return err;
    }

    if (typeof err.error === "string") {
      // err.error = one string from a 400 error.
      return err.error;
    }

    if (Array.isArray(err.error)) {
      // err.error = array of strings from a 400 error.
      let allErrors = "";

      for (const item of err.error) {
        allErrors += item + "<br>";
      }

      return allErrors;
    }

    if (typeof err.message === "string") {
      // Frontend exception containing message
      if (err.message.startsWith("Http failure response for ")) {
        return "The server is down or your internet connection is down.";
      }

      return err.message;
    }

    return "Some error occurred, please try again later.";
  }

}

ErrorsService.ɵfac = function ErrorsService_Factory(t) {
  return new (t || ErrorsService)();
};

ErrorsService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
  token: ErrorsService,
  factory: ErrorsService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 5651:
/*!******************************************************************!*\
  !*** ./src/app/services/global-services/notification.service.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationService": () => (/* binding */ NotificationService)
/* harmony export */ });
/* harmony import */ var notyf__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! notyf */ 4615);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _errors_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./errors.service */ 7050);



class NotificationService {
  constructor(errorsService) {
    this.errorsService = errorsService;
    this.notyf = new notyf__WEBPACK_IMPORTED_MODULE_0__.Notyf({
      duration: 6000,
      ripple: true,
      position: {
        x: "left",
        y: "bottom"
      }
    });
  }

  success(message) {
    this.notyf.success(message);
  }

  error(err) {
    this.notyf.error(this.errorsService.getError(err));
  }

}

NotificationService.ɵfac = function NotificationService_Factory(t) {
  return new (t || NotificationService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_errors_service__WEBPACK_IMPORTED_MODULE_1__.ErrorsService));
};

NotificationService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
  token: NotificationService,
  factory: NotificationService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 7296:
/*!*******************************************************************!*\
  !*** ./src/app/services/parking-services/parking-lots.service.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ParkingLotsService": () => (/* binding */ ParkingLotsService)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 8987);
/* harmony import */ var _global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../global-services/environment.service */ 4123);




class ParkingLotsService {
  constructor(httpClient, environmentService) {
    this.httpClient = httpClient;
    this.environmentService = environmentService;
    this.url = this.environmentService.parkingLotsUrl;
  }

  getAllParkingLots() {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this.httpClient.get(`${_this.url}`).toPromise();
    })();
  }

}

ParkingLotsService.ɵfac = function ParkingLotsService_Factory(t) {
  return new (t || ParkingLotsService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__.EnvironmentService));
};

ParkingLotsService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
  token: ParkingLotsService,
  factory: ParkingLotsService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 642:
/*!**************************************************************!*\
  !*** ./src/app/services/parking-services/tickets.service.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TicketsService": () => (/* binding */ TicketsService)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 8987);
/* harmony import */ var _global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../global-services/environment.service */ 4123);




class TicketsService {
  constructor(httpClient, environmentService) {
    this.httpClient = httpClient;
    this.environmentService = environmentService;
    this.url = this.environmentService.ticketsUrl;
  } // Get all ticket names by vehicle name


  getAllTicketNamesByVehicleName(vehicleName) {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this.httpClient.get(`${_this.url}/${vehicleName}`).toPromise();
    })();
  }

}

TicketsService.ɵfac = function TicketsService_Factory(t) {
  return new (t || TicketsService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__.EnvironmentService));
};

TicketsService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
  token: TicketsService,
  factory: TicketsService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 7970:
/*!***************************************************************!*\
  !*** ./src/app/services/parking-services/vehicles.service.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VehiclesService": () => (/* binding */ VehiclesService)
/* harmony export */ });
/* harmony import */ var I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 8987);
/* harmony import */ var _global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../global-services/environment.service */ 4123);




class VehiclesService {
  constructor(httpClient, environmentService) {
    this.httpClient = httpClient;
    this.environmentService = environmentService;
    this.url = this.environmentService.vehiclesUrl;
  } // Get vehicles names


  getAllVehiclesNames() {
    var _this = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this.httpClient.get(`${_this.url}/vehiclesNames`).toPromise();
    })();
  } // Create vehicle


  createVehicle(vehicle) {
    var _this2 = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return yield _this2.httpClient.post(`${_this2.url}`, vehicle).toPromise();
    })();
  } // Delete vehicle


  deleteVehicle(licensePlateId) {
    var _this3 = this;

    return (0,I_Code_Parking_Garage_Utron_Assignment_ParkingGarage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.httpClient.delete(`${_this3.url}/${licensePlateId}`).toPromise();
    })();
  }

}

VehiclesService.ɵfac = function VehiclesService_Factory(t) {
  return new (t || VehiclesService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_global_services_environment_service__WEBPACK_IMPORTED_MODULE_1__.EnvironmentService));
};

VehiclesService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
  token: VehiclesService,
  factory: VehiclesService.ɵfac,
  providedIn: 'root'
});

/***/ }),

/***/ 2340:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "environment": () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: false,
  apiServerUrl: "https://localhost:5001"
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

/***/ }),

/***/ 4431:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ 4497);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 6747);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 2340);





if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}

_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4431)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map