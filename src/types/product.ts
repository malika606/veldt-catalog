export type Category = "Heavy Hardware" | "Minimal" | "Limited";

export type Product = {
id: string;
name: string;
category: Category;
price: number;
description: string;
};
