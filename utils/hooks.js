import HandleNotification from "../components/HandleNotification";

const StoreResult = (
	AllScore,
	feedbackGiver,
	subCategoryAverage,
	category,
	domain,
	userObj,
	receiver,
	notificationToken
) => {
	if (subCategoryAverage.length) {
		let body = JSON.stringify({
			feedbackGiver: feedbackGiver,
			feedbackGiverUser: userObj?.user?.id,
			score: AllScore,
			is_complete: true,
			feedbackReciever: receiver?.user?.id,
			Catagory: category.id,
		});
		fetch(`${domain}/api/submissions/`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: body,
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				} else {
					console.log("failed");
				}
			})
			.then((json) => {
				console.log("Result Stored");
				// Sentry.Native.captureMessage(
				// 	`Result stored for ${feedbackGiver}`,
				// 	"info"
				// );
			})
			.catch((error) => {
				Sentry.Native.captureException(
					new Error(`Store result function error ${error}`)
				),
					console.log(error);
			});
	}
};
export default StoreResult;
