import { getRole } from "../index";

it.each(["text", "search", "tel", "url", "email"])(
	"uses combobox only while a %s input has an associated datalist",
	(type) => {
		const container = document.createElement("div");
		const input = document.createElement("input");
		input.type = type;
		input.setAttribute("list", "role-test-suggestions");
		const wrong = document.createElement("div");
		wrong.id = "role-test-suggestions";
		const datalist = document.createElement("datalist");
		datalist.id = wrong.id;
		container.append(input);
		document.body.append(container);
		const fallback = type === "search" ? "searchbox" : "textbox";
		try {
			expect(getRole(input)).toBe(fallback);
			container.append(wrong);
			expect(getRole(input)).toBe(fallback);
			wrong.replaceWith(datalist);
			expect(getRole(input)).toBe("combobox");
			datalist.remove();
			expect(getRole(input)).toBe(fallback);
		} finally {
			container.remove();
		}
	},
);
