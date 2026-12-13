import Base from 'ember-simple-auth/authenticators/base';
import { module, test } from 'qunit';

module('BaseAuthenticator', function (hooks) {
  let authenticator;

  hooks.beforeEach(function () {
    authenticator = Base.create();
  });

  module('#restore', function () {
    test('returns a rejecting promise', async function (assert) {
      assert.expect(1);
      try {
        await authenticator.restore();
        assert.ok(false);
      } catch (_error) {
        assert.ok(true);
      }
    });
  });

  module('#authenticate', function () {
    test('returns a rejecting promise', async function (assert) {
      assert.expect(1);
      try {
        await authenticator.authenticate();
        assert.ok(false);
      } catch (_error) {
        assert.ok(true);
      }
    });
  });

  module('#invalidate', function () {
    test('returns a resolving promise', async function (assert) {
      assert.expect(1);
      try {
        await authenticator.invalidate();
        assert.ok(true);
      } catch (_error) {
        assert.ok(false);
      }
    });
  });

  module('events', function () {
    test('passes the payload to the listeners as `detail`, newest listener first', function (assert) {
      authenticator.on('sessionDataUpdated', ({ detail }) => assert.step(`first ${detail.token}`));
      authenticator.on('sessionDataUpdated', ({ detail }) => assert.step(`second ${detail.token}`));
      authenticator.on('sessionDataInvalidated', () => assert.step('invalidated'));

      authenticator.trigger('sessionDataUpdated', { token: 'secret' });

      assert.verifySteps(['second secret', 'first secret']);
    });

    test('calls a listener once, no matter how often it was added', function (assert) {
      const listener = () => assert.step('updated');
      authenticator.on('sessionDataUpdated', listener);
      authenticator.on('sessionDataUpdated', listener);

      authenticator.trigger('sessionDataUpdated', {});

      assert.verifySteps(['updated']);
    });

    test('stops calling a listener that was removed', function (assert) {
      const listener = () => assert.step('updated');
      authenticator.on('sessionDataUpdated', listener);
      authenticator.off('sessionDataUpdated', listener);

      authenticator.trigger('sessionDataUpdated', {});

      assert.verifySteps([]);
    });
  });
});
