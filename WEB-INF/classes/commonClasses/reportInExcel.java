package commonClasses;
//dom4j-1.6.1.jar stax-api-1.0.1.jar xmlbeans-2.3.0.jar

import java.io.*;
import java.util.*;
import java.sql.*;
import java.lang.*;
import java.math.*;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

/*import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
*/

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.hssf.usermodel.*;
import org.apache.poi.hssf.util.*;
import org.apache.poi.ss.util.*;
import org.w3c.dom.*;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.DocumentBuilder;
import org.xml.sax.SAXException;
import org.xml.sax.SAXParseException;

public class reportInExcel
{
	public static HSSFWorkbook workbook = null;
	public static HSSFSheet sheet = null;
	public static HSSFCellStyle titleStyle = null;
	public static HSSFCellStyle paraStyle = null;
	public static HSSFCellStyle colTitleStyle = null;
	public static HSSFCellStyle whiteStyle = null;
	public static HSSFCellStyle colorStyle = null;
	public static HSSFCellStyle whiteRightStyle = null;
	public static HSSFCellStyle colorRightStyle = null;
	public static HSSFFont hSSFFont = null;
	public static HSSFPalette palette = null;
	public static boolean para=false;
	public static String nullColSubTitle="";
	public static int modVal=1;
	public static  String  callReport(String path,String xmlFileName,String excelFileName,String columnTitle,String columnSubTitle,String columnWidth,String alignStr,String frm_name,String paraValueList)
	{
System.out.println("inside the call report="+xmlFileName);
		String resStr="Success";
		String tag="";
		String id="";
		String value="";
		xmlFileName=path+"config/tempxml/"+xmlFileName;
System.out.println(" xmlFileName" + xmlFileName);
		String colTitleArray[]=columnTitle.split(",");
		String colSubTitleArray[]=columnSubTitle.split(",");
		String colWidthArray[]=columnWidth.split(",");
		String alignStrArray[]=alignStr.split(",");
		int colTypeNo = 0;

		try
		{
			DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
			DocumentBuilder db = dbf.newDocumentBuilder();
			Document doc = db.parse(xmlFileName);
			doc.getDocumentElement().normalize();
			Node item = doc.getChildNodes().item(0);
			NodeList employeeNodeList = doc.getElementsByTagName(item.getNodeName());
			NodeList list = doc.getElementsByTagName("*");

			Row row = null;
			Cell cell = null;
			int rowno=1;
	   	    int cellno = 0;

			workbook = new HSSFWorkbook();
			palette = workbook.getCustomPalette();
			titleStyle = createStyle(titleStyle,"titleStyle");
			paraStyle = createStyle(paraStyle,"paraStyle");
			colTitleStyle = createStyle(colTitleStyle,"colTitleStyle");
			whiteStyle = createStyle(whiteStyle,"whiteStyle");
			colorStyle = createStyle(colorStyle,"colorStyle");
			whiteRightStyle = createStyle(whiteRightStyle,"whiteRightStyle");
			colorRightStyle = createStyle(colorRightStyle,"colorRightStyle");


			para=false;
			sheet = workbook.createSheet(frm_name);
			rowno=0;

			//System.out.println(" list.getLength().=" + list.getLength());

	   	    // set Report Title
			row = sheet.createRow(rowno);
			row=setRowHeight(row);
			cell = row.createCell(0);
			cell.setCellValue(frm_name);
			cell=setStyle(workbook,row,rowno,cell,"");
			cell = row.createCell(1);
			cell=setStyle(workbook,row,rowno,cell,"");
			sheet.addMergedRegion(new CellRangeAddress(
			        0, //first row (0-based)
			        0, //last row  (0-based)
			        0, //first column (0-based)
			        1  //last column  (0-based)
			        ));
			rowno++;
	   	    // set main column Title
			row = sheet.createRow(rowno);
			row=setRowHeight(row);
	   	    for(cellno=0;cellno<colTitleArray.length;cellno++)
	   	    {
				 cell = row.createCell(cellno);
				 int colWidth=Integer.parseInt(colWidthArray[cellno]);
        		 sheet.setColumnWidth(cellno,colWidth*50);
				 cell.setCellValue(colTitleArray[cellno]);
        		 cell=setStyle(workbook,row,rowno,cell,"");
			}
			//set sub column Title
			nullColSubTitle=columnSubTitle.replaceAll(",","");
			modVal=1;
			if(!nullColSubTitle.equals(""))
			{
				rowno++;
				modVal=0;
				row = sheet.createRow(rowno);
				row=setRowHeight(row);

				for(cellno=0;cellno<colSubTitleArray.length;cellno++)
				{
					 cell = row.createCell(cellno);
					 int colWidth=Integer.parseInt(colWidthArray[cellno]);
					 sheet.setColumnWidth(cellno,colWidth*50);
					 cell.setCellValue(colSubTitleArray[cellno]);
					 System.out.println(colSubTitleArray[cellno]);
					 cell=setStyle(workbook,row,rowno,cell,"");
				}
			}

			// set data
			cellno=0;
			for (int itemCnt=0; itemCnt<list.getLength(); itemCnt++)
			 {
				 // Get element
				 Element element = (Element)list.item(itemCnt);
				 Node textNode = list.item(itemCnt).getFirstChild();
				 tag=element.getTagName().trim();
				 try
				 {
				 	id=element.getAttribute("id").trim();
			   	 }catch (Exception e){id="";}
				 try
				 {
				   value=textNode.getNodeValue().trim();
			   	 }catch (Exception e){value=" ";}
			   	 //System.out.println("tag="+tag+" id="+id+" value=" + value+" cellno="+cellno);
			   	 if(tag.equals("row"))
			   	 {
					 rowno++;
					 row = sheet.createRow(rowno);
					 row=setRowHeight(row);
					 cellno=0;
				 }
				/* if(tag.equals("cell"))
				 {
					 if(cellno<colWidthArray.length)
					 {
						 if(colWidthArray[cellno]!="0")
						 {
							cell = row.createCell(cellno);
							System.out.println("Cell Type :-"+alignStrArray[colTypeNo]+" AND "+colTypeNo);
							if(alignStrArray[colTypeNo].equals("varchar")) {
								cell.setCellType(CellType.STRING);
							}
							else if(alignStrArray[colTypeNo].equals("number")) {
								cell.setCellType(CellType.NUMERIC);
							}
							cell.setCellValue(value);
							//cell=setStyle(workbook,row,rowno,cell,alignStrArray[cellno]);
						 }
					 }
					cellno++;
					colTypeNo++;
				 }*/
if(tag.equals("cell")) {
    if(cellno < colWidthArray.length) {
        if(colWidthArray[cellno] != "0") {
            cell = row.createCell(cellno);
            System.out.println("Cell Type :-" + alignStrArray[colTypeNo] + " AND " + colTypeNo);
            if (colTypeNo < alignStrArray.length) { // Ensure within bounds
                if (alignStrArray[colTypeNo].equals("varchar")) {
                    cell.setCellType(CellType.STRING);
                } else if (alignStrArray[colTypeNo].equals("number")) {
                    cell.setCellType(CellType.NUMERIC);
                }
            }
            cell.setCellValue(value);
        }
    }
    cellno++;
    colTypeNo++; // Ensure this doesn't exceed alignStrArray length
}
				 value="";
				 id="";
				 tag="";
			 }
			sheet.protectSheet("password");
			if(paraValueList!=null)
			{
				rowno=1;
				para=false;
				sheet = workbook.createSheet("Parameters");
				String paraValueListArray[]=paraValueList.split("~");
				row = sheet.createRow(0);
				row=setRowHeight(row);
				cell = row.createCell(0);
				cell.setCellValue("Parameters Of "+frm_name);
				cell=setStyle(workbook,row,rowno,cell,"");
				sheet.addMergedRegion(new CellRangeAddress(
						0, //first row (0-based)
						0, //last row  (0-based)
						0, //first column (0-based)
						3  //last column  (0-based)
						));
				para=true;
				for(int paraCnt=0;paraCnt<paraValueListArray.length-1;paraCnt++)
				{
					row = sheet.createRow(rowno);
					row=setRowHeight(row);
					cell = row.createCell(0);
					cell.setCellValue(paraValueListArray[paraCnt++]);
					cell=setStyle(workbook,row,rowno,cell,"");
					cell = row.createCell(1);
					cell=setStyle(workbook,row,rowno,cell,"");
					sheet.addMergedRegion(new CellRangeAddress(
							rowno, //first row (0-based)
							rowno, //last row  (0-based)
							0, //first column (0-based)
							1  //last column  (0-based)
							));
					cell = row.createCell(2);
					cell.setCellValue(paraValueListArray[paraCnt]);
					cell=setStyle(workbook,row,rowno,cell,"");
					cell = row.createCell(3);
					cell=setStyle(workbook,row,rowno,cell,"");
					sheet.addMergedRegion(new CellRangeAddress(
							rowno, //first row (0-based)
							rowno, //last row  (0-based)
							2, //first column (0-based)
							3  //last column  (0-based)
							));
					rowno++;
				}
				sheet.protectSheet("password");
			}


            //System.out.println(" excelfileName=" + excelFileName);
			excelFileName=path+"REPORT/TempExcel/"+excelFileName;
            System.out.println(" excelfileName=" + excelFileName);
            FileOutputStream out = new FileOutputStream(new File(excelFileName));
            workbook.write(out);
            out.close();
        }
        catch (SAXParseException err)
        {
            System.out.println("** Parsing error" + ", line "+ err.getLineNumber() + ", uri " + err.getSystemId());
            System.out.println(" " + err.getMessage());
        }
        catch (SAXException e)
        {
            Exception x = e.getException();
            ((x == null) ? e : x).printStackTrace();
        }
        catch (Throwable t)
        {
            t.printStackTrace();
        }
		return resStr;
	}//end callReport

	public static  Row setRowHeight(Row row)
	{
		row.setHeight((short)450);
		return row;
	}//end setStyle

	public static  Cell setStyle(HSSFWorkbook workbook,Row row,int rowno,Cell cell,String alignStr)
	{
		try
		{
			if(para)
			{
				cell.setCellStyle(paraStyle);
				return cell;
			}
			if(rowno==0)
			{
				cell.setCellStyle(titleStyle);
				return cell;
			}
			else
			{
				if(rowno==1)
				{
					cell.setCellStyle(colTitleStyle);
					return cell;
				}
				if(rowno==2 && !nullColSubTitle.equals(""))
				{
					cell.setCellStyle(colTitleStyle);
					return cell;
				}
			}
			if(rowno%2==modVal)
			{
				if(alignStr.equals("right"))
				{
					cell.setCellStyle(whiteRightStyle);
				}
				else
				{
					cell.setCellStyle(whiteStyle);
				}
			}
			else
			{
				if(alignStr.equals("right"))
				{
					cell.setCellStyle(colorRightStyle);
				}
				else
				{
					cell.setCellStyle(colorStyle);
				}
			}
		}
        catch (Exception e)
        {
        }
        return cell;
	}//end setStyle


	public static  HSSFCellStyle createStyle(HSSFCellStyle cellStyle,String styleName)
	{
		try
		{
			cellStyle = workbook.createCellStyle();
			hSSFFont = workbook.createFont();
			hSSFFont.setFontName("Verdana");
			hSSFFont.setFontHeightInPoints((short) 10);
			if(styleName.equals("titleStyle") || styleName.equals("paraStyle") ||styleName.equals("colTitleStyle"))
			{
				 hSSFFont.setBold(true);		
	}
			else
			{
				 hSSFFont.setBold(true);		
	}
			cellStyle.setFont(hSSFFont);
			cellStyle.setVerticalAlignment(HSSFCellStyle.VERTICAL_CENTER);
			cellStyle.setBorderTop(HSSFCellStyle.BORDER_THIN);
			cellStyle.setBorderBottom(HSSFCellStyle.BORDER_THIN);
			cellStyle.setBorderLeft(HSSFCellStyle.BORDER_THIN);
			cellStyle.setBorderRight(HSSFCellStyle.BORDER_THIN);
			if(styleName.equals("colorStyle") || styleName.equals("colorRightStyle"))
			{
				int r=221;
				int g=235;
				int b=247;
			    HSSFColor hssfColor= palette.findColor((byte) r,(byte) g,(byte) b);
				palette.setColorAtIndex(HSSFColor.LAVENDER.index,(byte) r,(byte) g,(byte) b);
    			//hssfColor = palette.getColor(HSSFColor.LAVENDER.index);
				cellStyle.setFillForegroundColor(HSSFColor.LAVENDER.index);//HSSFColor.PLUM.index);
				cellStyle.setFillPattern(HSSFCellStyle.SOLID_FOREGROUND);
			}
			if(styleName.equals("colorRightStyle") || styleName.equals("whiteRightStyle"))
			{
				cellStyle.setAlignment(HSSFCellStyle.ALIGN_RIGHT);
			}
			else if(styleName.equals("titleStyle"))
			{
				cellStyle.setAlignment(HSSFCellStyle.ALIGN_CENTER);
			}
			else
			{
				cellStyle.setAlignment(HSSFCellStyle.ALIGN_LEFT);
			}

			return cellStyle;
		}
        catch (Exception e)
        {
        }
        return cellStyle;
	}//end setStyle

}// end reportInExcel

