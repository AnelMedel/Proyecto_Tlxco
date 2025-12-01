import { TestBed } from '@angular/core/testing';

import { AspiranteService } from './aspirante.service';

describe('Aspirante', () => {
  let service: AspiranteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AspiranteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});



//  <fieldset class="border border-gray-300 rounded-lg p-6">
//         <legend class="px-2 text-gray-600">Documentos</legend>

//         <div class="flex flex-col gap-4">

//           <div class="flex items-center justify-between">
//             <span>Acta de nacimiento:</span>
//             <input />
//           </div>

//           <div class="flex items-center justify-between">
//             <span>CURP:</span>
//             <input />
//           </div>

//           <div class="flex items-center justify-between">
//             <span>Certificado médico:</span>
//             <input />
//           </div>

//           <div class="flex items-center justify-between">
//             <span>Carta de no antecedentes penales:</span>
//             <input />
//           </div>

//           <div class="flex items-center justify-between">
//             <span>Número de Seguro Social:</span>
//             <input />
//           </div>

//           <div class="flex items-center justify-between">
//             <span>Constancia de estudios:</span>
//             <input />
//           </div>

//         </div>

//       </fieldset>
