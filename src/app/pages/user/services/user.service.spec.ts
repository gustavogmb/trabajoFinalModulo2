import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { Role, User } from '../interfaces/user.interface';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: 1,
    fullname: 'John Doe',
    username: 'johndoe',
    password: 'password123',
    role: Role.USER
  };

  const mockUsers: User[] = [
    mockUser,
    {
      id: 2,
      fullname: 'Jane Smith',
      username: 'janesmith',
      password: 'password123',
      role: Role.ADMIN
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UserService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all users', () => {
    service.getUsers().subscribe(users => {
      expect(users).toEqual(mockUsers);
      expect(users.length).toBe(2);
    });

    const req = httpMock.expectOne('http://localhost:3000/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  it('should retrieve user by id', () => {
    service.getUserById(1).subscribe(user => {
      expect(user).toEqual(mockUser);
      expect(user.id).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:3000/users/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('should create a new user', () => {
    const newUser: User = {
      id: 0,
      fullname: 'New User',
      username: 'newuser',
      password: 'password123',
      role: Role.USER
    };

    service.createUser(newUser).subscribe(user => {
      expect(user).toBeTruthy();
      expect(user.fullname).toBe('New User');
    });

    const req = httpMock.expectOne('http://localhost:3000/users');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newUser);
    req.flush({ ...newUser, id: 3 });
  });

  it('should update an existing user', () => {
    const updatedUser: User = {
      ...mockUser,
      fullname: 'Updated Name'
    };

    service.updateUser(1, updatedUser).subscribe(user => {
      expect(user.fullname).toBe('Updated Name');
    });

    const req = httpMock.expectOne('http://localhost:3000/users/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedUser);
    req.flush(updatedUser);
  });

  it('should delete a user', () => {
    service.deleteUser(1).subscribe(response => {
      expect(response).toBe(null as any);
    });

    const req = httpMock.expectOne('http://localhost:3000/users/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should handle error when getting users', () => {
    service.getUsers().subscribe({
      next: () => fail('should have failed'),
      error: (error) => {
        expect(error.status).toBe(500);
      }
    });

    const req = httpMock.expectOne('http://localhost:3000/users');
    req.flush('Error', { status: 500, statusText: 'Server Error' });
  });
});
