import { init } from "@sentry/react-native";
import * as Sentry from "sentry-expo";

Sentry.init({
	dsn: "https://2928250f94644128803b56702b407c52@o4505061765677056.ingest.sentry.io/4505214739283968",
	enableInExpoDevelopment: true,
	debug: true,

	// Set tracesSampleRate to 1.0 to capture 100%
	// of transactions for performance monitoring.
	// We recommend adjusting this value in production
	tracesSampleRate: 1.0,
});

export default Sentry;
