import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LoginComponent } from './login.component';
import { UtilService } from '@util/util.service';

class MockUtilService {
  onlyTeclasCaracteresLogin() {
    return '^[a-zA-Z0-9]+$';
  }
  showError(message: string) {}
  showSuccess(message: string) {}
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, HttpClientTestingModule, RouterTestingModule],
      providers: [
        { provide: UtilService, useClass: MockUtilService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Se debería validar el formulario de logueo', () => {
    const validUsuario = 'validUser';
    const validContrasenia = 'password123';

    component.formulario.setValue({
      usuario: validUsuario,
      contrasenia: validContrasenia,
    });

    expect(component.formulario.valid).toBeTrue();
  });
});
