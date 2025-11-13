import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import UserCreate from './user-create';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Role } from '../../interfaces/user.interface';

describe('UserCreate', () => {
  let component: UserCreate;
  let fixture: ComponentFixture<UserCreate>;
  let userService: jasmine.SpyObj<UserService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', ['createUser']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [UserCreate],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: UserService, useValue: userServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserCreate);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.userForm.value).toEqual({
      id: 0,
      fullname: '',
      username: '',
      password: '',
      role: Role.USER
    });
  });

  it('should validate required fields', () => {
    expect(component.userForm.valid).toBeFalsy();

    component.userForm.patchValue({
      fullname: 'John Doe',
      username: 'johndoe',
      password: 'password123',
      role: Role.USER
    });

    expect(component.userForm.valid).toBeTruthy();
  });

  it('should validate minimum length for fullname', () => {
    const fullnameControl = component.userForm.get('fullname');
    fullnameControl?.setValue('ab');

    expect(fullnameControl?.hasError('minlength')).toBeTruthy();
  });

  it('should create user successfully', () => {
    userService.createUser.and.returnValue(of({
      id: 1,
      fullname: 'John Doe',
      username: 'johndoe',
      password: 'password123',
      role: Role.USER
    }));

    component.userForm.patchValue({
      fullname: 'John Doe',
      username: 'johndoe',
      password: 'password123',
      role: Role.USER
    });

    component.onSubmit();

    expect(userService.createUser).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/users']);
  });

  it('should handle error when creating user fails', () => {
    userService.createUser.and.returnValue(throwError(() => new Error('Error')));
    spyOn(console, 'log');

    component.userForm.patchValue({
      fullname: 'John Doe',
      username: 'johndoe',
      password: 'password123',
      role: Role.USER
    });

    component.onSubmit();

    expect(userService.createUser).toHaveBeenCalled();
    expect(console.log).toHaveBeenCalledWith('Error al crear usuario', jasmine.any(Error));
    expect(component.isSubmitting).toBeFalsy();
  });

  it('should not submit if form is invalid', () => {
    component.userForm.patchValue({
      fullname: '',
      username: '',
      password: '',
      role: Role.USER
    });

    component.onSubmit();

    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should navigate to users list on cancel', () => {
    component.onCancel();

    expect(router.navigate).toHaveBeenCalledWith(['/users']);
  });

  it('should return correct error message', () => {
    const fullnameControl = component.userForm.get('fullname');
    fullnameControl?.setValue('');
    fullnameControl?.markAsTouched();

    const errorMessage = component.getErrorMessage('fullname');
    expect(errorMessage).toBe('fullname es requerido');
  });

  it('should check if field is invalid', () => {
    const fullnameControl = component.userForm.get('fullname');
    fullnameControl?.setValue('');
    fullnameControl?.markAsTouched();

    expect(component.isFieldInvalid('fullname')).toBeTruthy();
  });
});
