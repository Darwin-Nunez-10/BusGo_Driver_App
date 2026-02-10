// TypeScript declaration for react-native-recaptcha-v3

declare module "react-native-recaptcha-v3" {
  import * as React from "react";
  export interface ReCaptchaV3Props {
    siteKey: string;
    action: string;
    url: string;
    onReceiveToken: (token: string) => void;
    ref?: React.Ref<any>;
  }
  export class ReCaptchaV3 extends React.Component<ReCaptchaV3Props> {}
}
