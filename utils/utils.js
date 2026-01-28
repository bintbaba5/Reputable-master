function isValidEmail(value) {
	const re =
		/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
	return re.test(String(value).toLowerCase());
}

function validateEmail(value, setEmailError) {
	if (value == "") {
		setEmailError("Email required");
	} else if (isValidEmail(value)) {
		setEmailError("");
	} else {
		setEmailError("Invalid Email");
	}
}

const sumTrait = (Trait) => {
	let sum = 0;
	for (let i = 0; i < Trait.length; i++) {
		sum += parseFloat(Trait[i]);
	}
	return sum;
};

const averageTriat = (sumTraits, traitLength) => {
	return parseInt((sumTraits / traitLength) * 10);
};

const percantageTrait = (sumTraits, total) => {
	return Math.round(((sumTraits / total) * 100 * 100) / 100);
};

const sumArrays = (arrays) => {
	return arrays.reduce(
		(acc, array) => acc.map((sum, i) => sum + array[i]),
		new Array(arrays[0].length).fill(0)
	);
};

const sliceScore = (totalvalue, Data, sliceTo) => {
	let Score = [];
	for (let i = 1; i <= totalvalue; i++) {
		let sliced = Data.slice(sliceTo * (i - 1), sliceTo * i);
		Score = [...Score, sliced];
	}
	return Score;
};

export {
	validateEmail,
	sumTrait,
	sliceScore,
	sumArrays,
	percantageTrait,
	averageTriat,
};
