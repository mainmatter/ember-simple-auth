import EmberObject from '@ember/object';

export default EmberObject.extend({
  init() {
    this._super(...arguments);

    this._content = {};
  },

  read(name) {
    const value = name ? this._content[name] : this._content;

    if (value === null || value === undefined) {
      return value;
    } else {
      return decodeURIComponent(value);
    }
  },

  write(name, value) {
    if (value === null || value === undefined) {
      delete this._content[name];
    } else {
      this._content[name] = encodeURIComponent(value);
    }
  },

  clear(name) {
    let expires = new Date(0);
    this.write(name, null, { expires });
  },
});
