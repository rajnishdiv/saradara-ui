export const environment = {
    baseUri: "http://localhost:9081/authnz-bff/",
    googleClientId: 'YOUR_GOOGLE_CLIENT_ID',

    facebook: {
        authUri: 'https://www.facebook.com/v10.0/dialog/oauth',
        clientId: '909809241319896',
        authRedirectUri: 'http://localhost:4200/facebook/callback',
    },
    google:{
        authUri: 'https://accounts.google.com/o/oauth2/v2/auth',
        clientId: '459647333403-4vtgopkps8uj6lkbu27ofg0vjnbvoclp.apps.googleusercontent.com',
        authRedirectUri: 'http://localhost:4200/google/callback',
    }

};
