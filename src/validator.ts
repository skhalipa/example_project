export const Validator = {

  isValidEmail: function (email: string|null|undefined): boolean {
    if( typeof email === 'string' ) {
      const pattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;
      return pattern.test(email);
    }

    return false;
  },

  isValidMAC: function (mac: string|null|undefined): boolean {
    if( typeof mac === 'string' ) {
      const pattern = /^([0-9A-F]{2}[:-]){5}([0-9A-F]{2})$/i;
      return pattern.test(mac);
    }

    return false;
  },

  isValidIP: function (ip: string|null|undefined): boolean {
    if( typeof ip === 'string' ) {
      const pattern = /^(\d{1,3}\.){3}\d{1,3}$/i;
      return pattern.test(ip);
    }

    return false;
  },

  isValidUrl: function (url: string|null|undefined): boolean {
    if( typeof url === 'string' ) {
      const pattern = new RegExp(
        '^(https?:\\/\\/(?:(?!-)[A-Za-z\\d\\-_]+(?<!-)\\.[A-Za-z]{2,}' +
        '|\b(?:[0-9]{1,3}\\.){3}[0-9]{1,3}\b)' +
        '(?::[0-9]+)?(\\/[-A-Za-z0-9%_.~+=\\?\\/#&@!$*\'(),:;[]]*)?)$',
        'i'
      );
      return pattern.test(url);
    }

    return false;
  },

  isValidManufacturerName: function (name: string|null|undefined): boolean {
    if( typeof name === 'string' ) {
      // TODO: add validation code
      return true;
    }

    return false;
  }
}