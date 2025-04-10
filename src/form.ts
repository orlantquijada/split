import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";

const { fieldContext, formContext } = createFormHookContexts();
const { useAppForm } = createFormHook({
	fieldComponents: {
		Input,
		Label,
	},
	formComponents: {},
	fieldContext,
	formContext,
});

export { useAppForm };
