import axios from "axios";
import {AuthConfig} from "@/configs/auth.config.ts";

const axiosClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept:         'application/json',
    "Content-Type": 'application/json',
  },
  timeout: 0,
  withCredentials:  false,
  responseType:     'json',
  responseEncoding: 'utf-8',
  xsrfCookieName:   'XSRF-TOKEN',
  xsrfHeaderName:   'X-XSRF-TOKEN',
  maxRedirects:     5,
  socketPath:       null,
  decompress:       true,
});

const getTokenFromLocalStorage = (): string | null => {
  try {
    return localStorage.getItem(AuthConfig.localStorageTokenKey);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    return null;
  }
}

axiosClient.interceptors.request.use(
  config => {
    const token = getTokenFromLocalStorage();
    if( token ) config.headers.Authorization = `Bearer ${token}`;

    return config;
  },  error => Promise.reject(error)
);

// Add a response interceptor
axiosClient.interceptors.response.use(function onFulfilled(response) {
  // Any status code that lie within the range of 2xx cause this function to trigger
  // Do something with response data
  return response;

}, function onRejected(error) {
  // console.log(error);
  //
  // if( axios.isAxiosError(error) ) {
  //   if( error.response ) {
  //     const errObj = {
  //       status: error.response.status,
  //       statusText: error.response.statusText,
  //       message: error.response.data.message,
  //     };
  //
  //     return Promise.reject(errObj);
  //     console.log('RESPONSE: ', error.response);
  //   } else if( error.request ) {
  //     console.log('REQUEST: ', error.request);
  //   } else {
  //     console.log('UNKNOWN: ', error);
  //   }
  // } else {
  //   console.log('NOT AXIOS: ', error);
  // }
  //
  // console.log('sdlkfjsldjflskdjflksjflkjdflksjdflskjdfs', error);

  // Any status codes that falls outside the range of 2xx cause this function to trigger
  // Do something with response error
  return Promise.reject(error);
});

export default axiosClient;
