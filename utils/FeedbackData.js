import Sentry from "./Sentry";

const fetchFeedback = (domain, userId, setFeedbackData, setLoading) => {
	fetch(`${domain}/api/feedback_data/${userId}`)
		.then((res) => {
			if (res.ok) {
				return res.json();
			}
		})
		.then((json) => {
			setLoading(false);
			setFeedbackData(json);
			console.log("fetched");
			// setData(json);
		})
		.catch((error) => {
			console.log(error);
			Sentry.Native.captureException(error);
		});
};

export default fetchFeedback;
