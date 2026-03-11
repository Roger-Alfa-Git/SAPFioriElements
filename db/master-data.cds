using {
    cuid,
    sap.common.CodeList
} from '@sap/cds/common';

@cds.autoexpose
aspect MasterData {};

entity Countries : MasterData, cuid {
    code          : String(3);
    alpha_2       : String(2);
    alpha_3       : String(3);
    country       : String(80);
    nationality   : Association to Nationalities
                        on nationality.code = code;
    telephoneCode : Association to Codes
                        on telephoneCode.code = code;
    toDepartments : Composition of many Departments
                        on toDepartments.country = $self;
};

entity Nationalities : MasterData, {
    key code        : String(3);
        nationality : String(80);
};

entity Codes : MasterData, {
    key code          : String(3);
        telephoneCode : String(4);
        country       : Association to Countries;
}


entity Departments : MasterData, cuid {
    department  : String(80);
    capital     : String(80);
    country     : Association to Countries;
    toProvinces : Composition of many Provinces
                      on toProvinces.department = $self;
};

entity Provinces : MasterData, cuid {
    province   : String(80);
    department : Association to Departments;
    toRegions  : Composition of many Regions
                     on toRegions.province = $self;
}

entity Regions : MasterData, cuid {
    region   : String(80);
    province : Association to Provinces;
}

entity Genders : MasterData, cuid {
    gender : String(40);
    abbre  : String(2);
}

entity CivilStatus : MasterData, cuid {
    civilStatus : String(40);
    abbre       : String(4);
}


entity TypeDocuments : MasterData, cuid {
    document : String(40);
    code     : String(2);
}

entity Blocks : MasterData, cuid {
    block     : Int16;
    beginTime : Time;
    endTime   : Time;
    timeText  : String(20);

};

entity TypesAppointments : MasterData, cuid {
    type        : String(40);
    description : String;
};

entity TypePerson : MasterData, cuid {
    typePerson : String(80);

};

entity Status : MasterData, CodeList {
    key code        : String enum {
            OnHold = 'En espera';
            Confirmed = 'Confirmado';
            Pending = 'Pendiente';
            Attended = 'Atentido';
            Absent = 'Ausente';
        }
        criticality : Int16;
};

