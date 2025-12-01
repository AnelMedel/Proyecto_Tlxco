import { AspiranteService } from '../../services/aspirante.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { IftaLabelModule } from 'primeng/iftalabel';
import { FloatLabel } from 'primeng/floatlabel';
import { FloatLabelModule } from 'primeng/floatlabel';
import { RouterOutlet } from "@angular/router";


interface Option {
  name: string;
  code: string;
}

@Component({
  selector: 'form-component',
  standalone: true,
  imports: [
    FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule,
    SelectModule, InputNumberModule, IftaLabelModule, FloatLabelModule,
    RouterOutlet
  ],
  templateUrl: './form-component.html',
})
export class FormComponent {

  constructor(private aspiranteService: AspiranteService) { }

  // ==========================================================
  // 🔹 TODAS TUS VARIABLES IGUAL QUE EN TU HTML
  // ==========================================================

  nombre?: string;
  apaterno?: string;
  amaterno?: string;
  curp?: string;
  rfc?: string;
  correo?: string;

  fechaNacimiento?: Date | null;
  lugarNacimiento?: string;

  sexo?: string;
  nss?: string;

  celular?: string;
  telefonoCasa?: string;

  estadoCivil?: string;

  preparatoria?: string;
  estadoPrepa?: string;
  municipio?: string;

  promedio?: number;

  discapacidad?: string;
  tipoDiscapacidad?: string;
  tipoSangre?: string;

  alergiaMedicamento?: string;
  tipoAlergia?: string;
  cp?: string;
  estadoDireccion?: string;
  municipioDireccion?: string;
  colonia?: string;
  calle?: string;
  noExt?: string;
  noInt?: string;
  zona?: string;

  ingenieria?: string;
  formaEnterarse?: string;
  modalidad?: string;
  empresa?: string;
  direccionEmpresa?: string;
  telefonoEmpresa?: string;
  puesto?: string;
  horario?: string;

  apTutor?: string;
  amTutor?: string;
  nombreTutor?: string;
  celularTutor?: string;
  cpTutor?: string;
  estadoTutor?: string;
  municipioTutor?: string;
  coloniaTutor?: string;
  calleTutor?: string;
  noExtTutor?: string;
  noIntTutor?: string;

  contactoEmergencia?: string;
  parentescoEmergencia?: string;
  celularEmergencia1?: string;

  persona1?: string;
  parentesco1?: string;
  celularEmergencia2?: string;


  persona2?: string;
  parentesco2?: string;
  celularEmergencia3?: string;


  // ==========================================================
  // 🔹 OPCIONES COMO YA LAS TENÍAS
  // ==========================================================

  sexos: Option[] = [
    { name: 'Masculino', code: 'M' },
    { name: 'Femenino', code: 'F' },
  ];

  estadosCiviles: Option[] = [
    { name: 'Soltero(a)', code: 'S' },
    { name: 'Casado(a)', code: 'C' },
    { name: 'Divorciado(a)', code: 'D' },
    { name: 'Viudo(a)', code: 'V' },
  ];

  estados: Option[] = [
    { name: 'Tlaxcala', code: 'TLX' },
    { name: 'Puebla', code: 'PUE' },
    { name: 'CDMX', code: 'CDMX' },
    { name: 'Veracruz', code: 'VER' },
  ];

  discapacidades: Option[] = [
    { name: 'Sí', code: 'SI' },
    { name: 'No', code: 'NO' },
  ];

  tiposSangre: Option[] = [
    { name: 'A+', code: 'AM' },
    { name: 'A-', code: 'AN' },
    { name: 'B+', code: 'BM' },
    { name: 'B-', code: 'BN' },
    { name: 'AB+', code: 'ABM' },
    { name: 'AB-', code: 'ABN' },
    { name: 'O+', code: 'OM' },
    { name: 'O-', code: 'ON' },
  ];

  alergias: Option[] = [
    { name: 'Sí', code: 'SI' },
    { name: 'No', code: 'NO' },
  ];

  ingenierias: Option[] = [
    { name: 'Ingeniería en Electromecánica', code: 'INGE' },
    { name: 'Ingeniería en Gestión empresarial', code: 'INGGE' },
    { name: 'Ingeniería en Logística', code: 'INGL' },
    { name: 'Ingeniería en Materiales', code: 'INGM' },
    { name: 'Ingeniería en Química', code: 'INGQ' },
  ];

  modalidades: Option[] = [
    { name: 'A (Lun-Vie)', code: 'A' },
    { name: 'B (Sáb)', code: 'B' },
  ];

  // ==========================================================
  // 🔹 MÉTODO PARA GUARDAR ASPIRANTE
  // ==========================================================

  guardarAspirante() {
    const aspirante = {
      nombre: this.nombre,
      apaterno: this.apaterno,
      amaterno: this.amaterno,
      curp: this.curp,
      rfc: this.rfc,
      correo: this.correo,
      fechaNacimiento: this.fechaNacimiento,
      lugarNacimiento: this.lugarNacimiento,
      sexo: this.sexo,
      nss: this.nss,
      celular: this.celular,
      telefonoCasa: this.telefonoCasa,
      estadoCivil: this.estadoCivil,
      preparatoria: this.preparatoria,
      estadoPrepa: this.estadoPrepa,
      municipio: this.municipio,
      promedio: this.promedio,
      discapacidad: this.discapacidad,
      tipoDiscapacidad: this.tipoDiscapacidad,
      tipoSangre: this.tipoSangre,
      alergiaMedicamento: this.alergiaMedicamento,
      tipoAlergia: this.tipoAlergia,
      cp: this.cp,
      estadoDireccion: this.estadoDireccion,
      municipioDireccion: this.municipioDireccion,
      colonia: this.colonia,
      calle: this.calle,
      noExt: this.noExt,
      noInt: this.noInt,
      zona: this.zona,
      ingenieria: this.ingenieria,
      formaEnterarse: this.formaEnterarse,
      modalidad: this.modalidad,
      empresa: this.empresa,
      direccionEmpresa: this.direccionEmpresa,
      telefonoEmpresa: this.telefonoEmpresa,
      puesto: this.puesto,
      horario: this.horario,
      apTutor: this.apTutor,
      amTutor: this.amTutor,
      nombreTutor: this.nombreTutor,
      celularTutor: this.celularTutor,
      cpTutor: this.cpTutor,
      estadoTutor: this.estadoTutor,
      municipioTutor: this.municipioTutor,
      coloniaTutor: this.coloniaTutor,
      calleTutor: this.calleTutor,
      noExtTutor: this.noExtTutor,
      noIntTutor: this.noIntTutor,
      contactoEmergencia: this.contactoEmergencia,
      parentescoEmergencia: this.parentescoEmergencia,
      celularEmergencia1: this.celularEmergencia1,
      persona1: this.persona1,
      parentesco1: this.parentesco1,
      celularEmergencia2: this.celularEmergencia2,
      persona2: this.persona2,
      parentesco2: this.parentesco2,
      celularEmergencia3: this.celularEmergencia3,
    };

    console.log("Aspirante a guardar:", aspirante);

    this.aspiranteService.guardarAspirante(aspirante).subscribe({
      next: (res: any) => {
        console.log("Guardado con éxito:", res);
        alert("Aspirante guardado.");
      },
      error: (err: any) => {
        console.error(err);
        alert("Error al guardar aspirante.");
      }
    });
  }
}
