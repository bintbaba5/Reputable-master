import {
	averageTriat,
	sliceScore,
	sumArrays,
	sumTrait,
	percantageTrait,
} from "../../utils/utils";

const resultCalculation = (allAnswer, category, receiver) => {
	const numAnswers = receiver
		? allAnswer.splice(0, category?.questions.length)
		: allAnswer;

	const subCategory = sliceScore(
		category?.subcategory.length,
		numAnswers.reverse(),
		category?.questions.length / category?.subcategory.length
	);

	const sumSubCategory = subCategory.map((sub) => sumTrait(sub));
	const totalSumSubCategory = sumSubCategory.reduce((a, b) => a + b, 0);

	const AverageSubCategory = sumSubCategory.map((sum) =>
		averageTriat(sum, category?.questions.length / category?.subcategory.length)
	);

	const percentageSubCategory = sumSubCategory.map((sum) =>
		percantageTrait(sum, totalSumSubCategory)
	);

	let subCategoryAverage;
	if (receiver) {
		subCategoryAverage = sumArrays(
			sliceScore(
				allAnswer.length,
				allAnswer.flatMap((answer) =>
					AverageSubCategory.map((average) => (answer * average) / 10)
				),
				category?.subcategory.length
			)
		).map((totalAverageScore) =>
			(totalAverageScore / allAnswer.length).toFixed(2)
		);
	} else {
		subCategoryAverage = AverageSubCategory;
	}

	const pieChartData = category?.subcategory.map((item, index) => ({
		name: item.title,
		Score: percentageSubCategory[index],
		color: item.color,
		legendFontColor: "#7F7F7F",
		legendFontSize: 15,
	}));

	return {
		Piechart: pieChartData,
		percentage: percentageSubCategory,
		average: subCategoryAverage,
	};
};

export default resultCalculation;
