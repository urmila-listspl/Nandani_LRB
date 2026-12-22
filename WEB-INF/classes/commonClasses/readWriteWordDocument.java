package commonClasses;

import java.io.*;
import java.util.*;
import java.sql.*;
import java.lang.*;
import java.math.*;

import org.apache.poi.poifs.filesystem.*;
import org.apache.poi.hwpf.extractor.*;
import org.apache.poi.hwpf.usermodel.*;
import org.apache.poi.hwpf.*;
import org.apache.poi.hwpf.model.*;

import org.apache.poi.util.IOUtils;
import org.apache.poi.xwpf.usermodel.*;
import org.apache.poi.openxml4j.opc.PackagePart;
import org.apache.poi.xwpf.model.*;

import org.openxmlformats.schemas.wordprocessingml.x2006.main.*;

public class readWriteWordDocument
{
	public static String res="Success";

	public static XWPFDocument createNewDocument(String oldFileName,String newFileName)
	{
		XWPFDocument newDocument = null;
		try
		{
			InputStream oldFis = new FileInputStream(oldFileName);
			XWPFDocument oldDocument = new XWPFDocument(oldFis);
			FileOutputStream outStream = new FileOutputStream(newFileName);
			oldDocument.write(outStream);
			outStream.close();
			InputStream newFis = new FileInputStream(newFileName);
			newDocument = new XWPFDocument(newFis);
		}catch(Exception e){}
		return newDocument;
	}

    public static void saveWordFile(String fileName, XWPFDocument doc) throws FileNotFoundException, IOException{
        FileOutputStream out = null;
        try{
            out = new FileOutputStream(fileName);
            doc.write(out);
        }
        finally{
            out.close();
        }
    }

	public static XWPFDocument replaceVariables(XWPFDocument newDocument ,String findText, String replaceText)
	{
		List<XWPFParagraph> paragraphs= newDocument.getParagraphs();
		for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
		{
			XWPFParagraph paragraph = paragraphs.get(paraNo);
			String paraText=paragraph.getText();
			if(paraText.contains(findText))
			{
				paraText=paraText.replaceAll(findText, replaceText);
				List<XWPFRun> runs = paragraph.getRuns();
				String word="";
				XWPFRun run =null;
				for (int r=0; r<runs.size();r++)
				{
					run =runs.get(r);
					word=word+run.getText(0);
				}
				if(word.contains(findText))
				{
					for (int r=0; r<runs.size();r++)
					{
						run =runs.get(r);
						run.setText("",0);
					}
					word=word.replaceAll(findText,replaceText);
					run.setText(word,0);
				}
			}
		}
		return newDocument ;
	}

	public static String[] getTableColumnList(XWPFDocument newDocument)
	{
		List<XWPFTable> tables = newDocument.getTables();
		String tableColumnNameList[]=new String[tables.size()];
		for (int tableNo=0; tableNo<tables.size();tableNo++)
		{
			XWPFTable table = tables.get(tableNo);
			//List<XWPFTableRow> tableRows = table.getRows();
			XWPFTableRow tableRow = table.getRow(1);
			List<XWPFTableCell> tableCells = tableRow.getTableCells();
			for (int c=0; c<tableCells.size();c++)
			{
				XWPFTableCell tableCell = tableCells.get(c);
				tableColumnNameList[tableNo]=tableColumnNameList[tableNo]+tableCell.getText()+"~";
			 }
			 tableColumnNameList[tableNo]=tableColumnNameList[tableNo].replace("null","");
		 }
		return tableColumnNameList;
	}

	public static String getTableNameList(XWPFDocument newDocument)
	{
		String tableNameList="";
		List<XWPFParagraph> paragraphs= newDocument.getParagraphs();
		for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
		{
			XWPFParagraph paragraph = paragraphs.get(paraNo);
			List<XWPFRun> runs = paragraph.getRuns();
			for (int r=0; r<runs.size();r++)
			{
				XWPFRun run = runs.get(r);
				String text=run.getText(0);
				if(text.contains("</T/") && text.contains("/T/>"))
				{
					tableNameList=tableNameList+text+"#"+paraNo+"~";

					//newDocument.removeBodyElement(paraNo);
				}
			}
		}
		return tableNameList ;
	}

    public static XWPFDocument addRows(XWPFDocument newDocument,int tableNo,int noOfRows)
    {
		List<XWPFTable> tables = newDocument.getTables();
		XWPFTable table = tables.get(tableNo);
		for(int rowNo=0;rowNo<noOfRows-1;rowNo++)
		{
			XWPFTableRow tableRow = table.createRow();
		}
        return newDocument ;
    }

    public static XWPFDocument replaceTable(XWPFDocument newDocument,int tableNo,ResultSet queryStringRs)
    {
		try
		{
			List<XWPFTable> tables = newDocument.getTables();
			XWPFTable table = tables.get(tableNo);
			List<XWPFTableRow> tableRows = table.getRows();
			XWPFTableRow firstRow=table.getRow(1);
			int rowNo=2;
			while(queryStringRs.next())
			{
					XWPFTableRow tableRow = tableRows.get(rowNo);
					List<XWPFTableCell> tableCells = tableRow.getTableCells();
					for (int columnNo=0; columnNo<tableCells.size();columnNo++)
					{
						XWPFTableCell firsRowTableCell = firstRow.getCell(columnNo);
						XWPFParagraph  oldParagraph = firsRowTableCell.getParagraphs().get(0);
						List<XWPFRun> runs = oldParagraph.getRuns();
						XWPFRun oldParagraphRun = runs.get(0);

						XWPFTableCell tableCell = tableRow.getCell(columnNo);
						String tableCellValue=queryStringRs.getString(columnNo+1);
						XWPFParagraph newParagraph = tableCell.getParagraphs().get(0);
						XWPFRun newParagraphRun = newParagraph.createRun();
    					newParagraphRun.setText(tableCellValue);
						setFontToRun(oldParagraphRun,newParagraphRun);
						//tableCell.setText(tableCellValue);
					 }
					 rowNo++;
			  }
			  table.removeRow(1);
		}
		catch(Exception e)
		{
			System.out.println(" error in replaceTable function="+e.toString());
		}
       	return newDocument ;
    }

	public static String getQuery(String []nameOfParameters,String []valueOfParameters,String queryString)
	{
		try
		{
			for(int cnt=0;cnt<nameOfParameters.length;cnt++)
			{
				if(queryString.indexOf(nameOfParameters[cnt])!=-1)
				{
					queryString=queryString.replaceAll(nameOfParameters[cnt],valueOfParameters[cnt]);
				}
			}
			return queryString;
		}catch(Exception e){return queryString;}


	}
// start setfont to paragraph
	public static void setFontToRun(XWPFRun oldParagraphRun,XWPFRun newParagraphRun)
	{
			//newParagraphRun.setFontSize(oldParagraphRun.getFontSize()/2);
			newParagraphRun.setFontFamily(oldParagraphRun.getFontFamily());
			newParagraphRun.setBold(oldParagraphRun.isBold());
			newParagraphRun.setItalic(oldParagraphRun.isItalic());
			newParagraphRun.setColor(oldParagraphRun.getColor());
	}
// end setfont to paragraph


// start setfont to paragraph
	public static void setFont(Paragraph par,XWPFParagraph newParagraph,CharacterRun paragraphRun,XWPFRun newParagraphRun)
	{
			if(par.getJustification()==0)
			{
				newParagraph.setAlignment(ParagraphAlignment.LEFT);
			}
			else if(par.getJustification()==1)
			{
				newParagraph.setAlignment(ParagraphAlignment.CENTER);

			}
			else if(par.getJustification()==2)
			{
				newParagraph.setAlignment(ParagraphAlignment.RIGHT);
			}
			else //if(par.getJustification()==3)
			{
				//newParagraph.setAlignment(ParagraphAlignment.LEFT);
				newParagraph.setAlignment(ParagraphAlignment.BOTH);
			}
			newParagraphRun.setFontSize(paragraphRun.getFontSize()/2);
			newParagraphRun.setFontFamily(paragraphRun.getFontName());
			newParagraphRun.setBold(paragraphRun.isBold());
			newParagraphRun.setItalic(paragraphRun.isItalic());
			newParagraph.setSpacingLineRule(LineSpacingRule.EXACT);//AUTO,EXACT, AT_LEAST
			//newParagraph.setSpacingLineRule(LineSpacingRule.valueOf(2)); //1,2,3
			newParagraph.setSpacingBeforeLines(0);
			newParagraph.setSpacingAfterLines(0);
			//newParagraphRun.setStrike(true);
			//newParagraphRun.setSubscript(VerticalAlign.SUPERSCRIPT);
			//newParagraphRun.setUnderline(UnderlinePatterns.DASHED_HEAVY);
			//newParagraphRun.setUnderline(UnderlinePatterns.DOT_DOT_DASH);
			//newParagraphRun.setTextPosition(100);
	}
// end setfont to paragraph

// start findAndReplace in paragraph
	public static void findAndReplace(XWPFRun newParagraphRun,String word,String []findListArray,String []replaceListArray)
	{
		for(int findCnt=0;findCnt<findListArray.length;findCnt++)
		{
			if(word.indexOf(findListArray[findCnt])!=-1)
			{
				String replStr=replaceListArray[findCnt];

				//System.out.println(" word "+word+"=="+findListArray[findCnt]+"=="+replaceListArray[findCnt]);
				break;
			}
		}
	}
// end findAndReplace in paragraph

// start setTableProperty to table
	public static void setTableProperty(XWPFTable newTable)
	{
		CTTbl tablect        = newTable.getCTTbl();
		CTTblPr pr         = tablect.getTblPr();
		CTString styleTable = pr.addNewTblStyle();
		styleTable.setVal("meinStyle");
		CTTblWidth  tblW = pr.getTblW();
		tblW.setW(BigInteger.valueOf(5000));
		tblW.setType(STTblWidth.PCT);
		pr.setTblW(tblW);
		tablect.setTblPr(pr);
		CTJc jc = pr.addNewJc();
		jc.setVal(STJc.LEFT);
		pr.setJc(jc);
		//pr.addNewTblLayout().setType(STTblLayoutType.AUTOFIT);
		//pr.addNewTblLayout().setFAutofit(true);

	/*
		CTOnOff wordWrap = newParagraph.addNewWordWrap();
		wordWrap.setVal(STOnOff.FALSE);*/
		//assertEquals(false, newParagraph.isWordWrap());
	}
// end setTableProperty to table

// start setTableRowProperty in table Row
	public static void setTableRowProperty(XWPFTableRow newTableRow)
	{
		// get table row properties (trPr)
		CTTrPr trPr = newTableRow.getCtRow().addNewTrPr();
		// set row height; units = twentieth of a point, 360 = 0.25"
		CTHeight ht = trPr.addNewTrHeight();
		ht.setVal(BigInteger.valueOf(100));
		// end get table row properties (trPr)
	}
// end setTableRowProperty in table row

// start setTableCellProperty in table cell
	public static void setTableCellProperty(XWPFTableCell newTableCell)
	{
		newTableCell.getCTTc().addNewTcPr().addNewTcW().setW(BigInteger.valueOf(283));
		// get a table cell properties element (tcPr)
		CTTcPr tcpr = newTableCell.getCTTc().addNewTcPr();
		// set vertical alignment to "top"
		CTVerticalJc va = tcpr.addNewVAlign();
		va.setVal(STVerticalJc.TOP);
		// End get a table cell properties element (tcPr)
		// create cell color element
		//CTShd ctshd = tcpr.addNewShd();
		//ctshd.setColor("auto");
		//ctshd.setVal(STShd.CLEAR);
		//ctshd.setFill("A7BFDE");
	}
// end setTableCellProperty in table cell

// start setPageSetup
	public static void setPageSetup(XWPFDocument document)
	{
			CTSectPr sectPr = document.getDocument().getBody().addNewSectPr();
			CTPageMar pageMar = sectPr.addNewPgMar();
			pageMar.setLeft(BigInteger.valueOf(720L));
			pageMar.setTop(BigInteger.valueOf(1440L));
			pageMar.setRight(BigInteger.valueOf(720L));
			pageMar.setBottom(BigInteger.valueOf(1440L));
			// start set PageOrientation
			CTDocument1 ctdocument = document.getDocument();
			CTBody body = ctdocument.getBody();
			if (!body.isSetSectPr()) {
			     body.addNewSectPr();
			}
			CTSectPr section = body.getSectPr();

			if(!section.isSetPgSz()) {
			    section.addNewPgSz();
			}
			CTPageSz pageSize = section.getPgSz();
			pageSize.setOrient(STPageOrientation.PORTRAIT);//LANDSCAPE);
			// size of pages in this site http://stackoverflow.com/questions/20188953/how-to-set-page-orientation-for-word-document
			// for A4 size 595x824
			//pageSize.setW(BigInteger.valueOf(16840)); // 595*20
			//pageSize.setH(BigInteger.valueOf(1190));// 824*20
			// End set PageOrientation

	}
// end setPageSetup

// start setPageHeaderFooter
	public static void setPageHeaderFooter(HWPFDocument oldDocument,XWPFDocument newDocument)
	{
		//http://apache-poi.1045710.n5.nabble.com/Create-Header-XWPF-td5711976.html
		try
		{
			HeaderStories headerStore =	new HeaderStories(oldDocument);
			String header = headerStore.getHeader(1);
			//System.out.println(" header "+header);
			String footer = headerStore.getFooter(1);
			//System.out.println(" footer "+footer);

			CTP ctp = CTP.Factory.newInstance();
			CTR ctr = ctp.addNewR();
			CTRPr rpr = ctr.addNewRPr();
			CTText textt = ctr.addNewT();
			XWPFParagraph codePara = new XWPFParagraph( ctp, newDocument);
			XWPFParagraph[] newparagraphs = new XWPFParagraph[1];
			newparagraphs[0] = codePara;
			CTSectPr sectPr = newDocument.getDocument().getBody().addNewSectPr();
			XWPFHeaderFooterPolicy headerFooterPolicy = new  XWPFHeaderFooterPolicy( newDocument, sectPr );
			if(header!="")
			{

				headerFooterPolicy.createHeader( STHdrFtr.DEFAULT, newparagraphs );
				textt.setStringValue(header);
			}
			if(footer!="")
			{
				textt.setStringValue(footer);
				headerFooterPolicy.createFooter( STHdrFtr.DEFAULT, newparagraphs );
			}

		}catch(Exception e){System.out.println(e.toString());}


	}
// end setPageHeaderFooter

}// end of readWriteWordDocument
