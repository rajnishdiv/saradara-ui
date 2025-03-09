import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseUrl: string = environment.baseUri + 'api/v1/authenticate';
  private readonly facebookAuthUrl: string = `https://www.facebook.com/v10.0/dialog/oauth?client_id=${environment.facebook.clientId}&redirect_uri=${environment.facebook.authRedirectUri}&scope=email`;
  private readonly googleUri: string = ``
  private loggedIn = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) { }
  
  isLoggedIn$ = this.loggedIn.asObservable();
  checkLogin(): void {
    const token = localStorage.getItem('access-token');
    this.loggedIn.next(token !== null);
  }
  logout(): void {
    localStorage.removeItem('access-token');
    this.loggedIn.next(false);
  }
  updateLoginState(isLoggedIn: boolean): void {
    this.loggedIn.next(isLoggedIn);
  }

  login(login: any, loginType: string): Observable<any> {
    const url = `${this.baseUrl}/${loginType}`;
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: '*/*',
    });

    const body = {
      username: login.username,
      password: login.password,
      channelId: 0,
      authenticated: true,
    };

    // Use observe: 'response' to capture headers
    return this.http.post(url, body, { headers, observe: 'response' });
  }

  public loginWithFacebook(): void {
    const params = new URLSearchParams({
      client_id: environment.facebook.clientId,
      redirect_uri: environment.facebook.authRedirectUri,
      response_type: 'code',
      scope: 'email',
    });
    console.log('Facebook login params:', `${environment.facebook.authUri}?${params.toString()}`);
    window.location.href = `${environment.facebook.authUri}?${params.toString()}`;
  }

  loginWithGoogle(): void {
    const params = new URLSearchParams({
      client_id: environment.google.clientId,
      redirect_uri: environment.google.authRedirectUri,
      response_type: 'code',
      scope: 'email profile',
    });
    window.location.href = `${environment.google.authUri}?${params.toString()}`;
  }
}

