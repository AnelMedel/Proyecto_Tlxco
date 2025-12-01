import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AspiranteService {

  private apiUrl = 'http://localhost:8080/api/aspirantes';

  constructor(private http: HttpClient) {}

  guardarAspirante(aspirante: any): Observable<any> {
    return this.http.post('${this.apiUrl}/guardarAspirante', aspirante);
  }
}
