let message = {};
async function DeleteMesssage(message_id) {
	await fetch(`https://reputableapp.up.railway.app/chat/delete/${message_id}/`)
		.then((response) => response.json())
		.then((json) => {
			let Msg = [];
			message = json.message;
		})
		.catch((error) => alert("Please check your internet connection"));
}

async function fetchMessage(user_id, recipient_id, roomName) {
	// const globalContext = useContext(Context);
	// const { domain } = globalContext;
	// await fetch(`${domain}/chat/api/${user_id}/${recipient_id}/${roomName}/`)
	// 	.then((response) => response.json())
	// 	.then((json) => {
	// 		message = json.message;
	// 	})
	// 	.catch((error) => alert("Please check your internet connection"));
	// console.log(message.id);
	// return message;
}
export { DeleteMesssage, fetchMessage };
