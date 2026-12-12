import sharedStyles from '../../../_shared/styles.module.css';

const Counter21PrivacyPage = () => (
  <>
    <h1>Counter21 Privacy Policy</h1>
    <p>Effective December 12, 2026</p>
    <h2 className={sharedStyles.header2}>What stays on your device</h2>
    <p>
      Counter21 works offline without an account. It reads your device’s
      language and appearance settings to display the app. It checks your
      answers on your device and keeps your current round in memory. When the
      app process ends, the round is discarded. There is no saved practice
      history to delete.
    </p>
    <h2 className={sharedStyles.header2}>Collection and sharing</h2>
    <p>
      Counter21 does not send your answers, progress or device settings to the
      developer or anyone else. It has no ads, analytics or account database.
      The developer does not sell or share your practice data.
    </p>
    <h2 className={sharedStyles.header2}>Your device and app store</h2>
    <p>
      Your operating system or app store may process downloads, updates and
      crash reports under its own privacy policy and your device settings.
    </p>
    <h2 className={sharedStyles.header2}>Visiting this page</h2>
    <p>
      Opening this policy takes you to segebre.dev in your browser. Vercel hosts
      this site and receives your IP address and browser request to deliver the
      page. The link includes no practice data.
    </p>
    <h2 className={sharedStyles.header2}>Privacy questions</h2>
    <p>
      For privacy questions or requests, email Counter21’s developer, Juan
      Enrique Segebre Zaghmout, at{' '}
      <a href="mailto:hi@segebre.dev">hi@segebre.dev</a>. Include only the
      details needed to answer your question.
    </p>
  </>
);

export { metadata } from './metadata';
export default Counter21PrivacyPage;
