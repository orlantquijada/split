"use client";

import { useState } from "react";
import { type StepsData, initialStep } from "~/split";
import AssignItemsStep from "./AssignItemsStep";
import UploadReceiptStep from "./UploadReceiptStep";

export default function NewSplitSteps() {
	const [steps, setSteps] = useState<StepsData>(initialStep);

	if (steps.step === 1) return <UploadReceiptStep setNextStep={setSteps} />;
	if (steps.step === 2) return <AssignItemsStep data={steps.data} />;

	return null;
}
