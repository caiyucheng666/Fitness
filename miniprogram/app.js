const { ensureInitialized } = require('./utils/storage');

App({
  onLaunch() {
    ensureInitialized();
  }
});
