
"use client"

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface ExportButtonProps {
    data: any[];
}

export default function ExportButton({ data }: ExportButtonProps) {
    const convertToCSV = (objArray: any[]) => {
        if (objArray.length === 0) return "";
        const array = typeof objArray != 'object' ? JSON.parse(objArray) : objArray;
        let str = '';
        const header = Object.keys(array[0]).join(',') + '\r\n';
        str += header;

        for (let i = 0; i < array.length; i++) {
            let line = '';
            for (let index in array[i]) {
                if (line != '') line += ','
                line += array[i][index];
            }
            str += line + '\r\n';
        }
        return str;
    }

    const handleExport = () => {
        if (data.length === 0) return;
        const csvData = convertToCSV(data);
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "exam_results.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <Button onClick={handleExport} disabled={data.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
        </Button>
    )
}
