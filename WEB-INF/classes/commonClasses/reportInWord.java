package commonClasses;
//.;D:\Apache_DOCMGM\lib_old\servlet-api.jar;D:\Apache_DOCMGM\lib_old\commons-codec-1.5.jar;D:\Apache_DOCMGM\lib_old\dom4j-1.4-dev-2.jar;D:\Apache_DOCMGM\lib_old\ooxml-schemas-1.0.jar;D:\Apache_DOCMGM\lib_old\poi-3.10-FINAL.jar;D:\Apache_DOCMGM\lib_old\poi-ooxml-3.10-FINAL.jar;D:\Apache_DOCMGM\lib_old\poi-scratchpad-3.10-FINAL.jar

import java.io.*;
import java.util.*;
import java.sql.*;
import java.lang.*;
import java.math.*;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;


import org.apache.poi.poifs.filesystem.*;
import org.apache.poi.hwpf.extractor.*;
import org.apache.poi.hwpf.usermodel.*;
import org.apache.poi.hwpf.*;
import org.apache.poi.hwpf.model.*;

import org.apache.poi.util.IOUtils;
import org.apache.poi.xwpf.usermodel.*;
import org.apache.poi.openxml4j.opc.PackagePart;
import org.apache.poi.xwpf.model.*;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;


import java.util.Date;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import org.openxmlformats.schemas.wordprocessingml.x2006.main.*;

public class reportInWord extends HttpServlet
{
	public static String resStr="Success";
	public static Connection cn=null;
	public static Connection otherCn=null;
	public static Map<String, String[]> paraNameValue = new HashMap<String, String[]>();
	public static Map<String, String[]> tableNameRows = new HashMap<String, String[]>();
	public static Map<String, String[]> rnoMap = new HashMap<String, String[]>();
	public static String newFileNameStr=null;
	public static int seqNo=0;
	public static int srNo=1;
	public static String tableNameList="";
	public static String dbd_driverid="";
	public static String dbd_user="";
	public static String dbd_dblink="";

    public void doPost(HttpServletRequest request,HttpServletResponse response)throws ServletException,IOException
    {
		try
		{
			HttpSession session=request.getSession();
			String path=(String)session.getAttribute("p_path");
			cn =(java.sql.Connection)session.getAttribute("p_conn");
			otherCn =(java.sql.Connection)session.getAttribute("p_conn");
			path=path+"config/";
			String format=request.getParameter("format");
			format=format.toUpperCase();

			String wordFileName=request.getParameter("templateName");//"testXWPF.docx";

			String oldFile="wordtemplate/"+wordFileName;

			Date date = new Date();
			SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd_hhmmss_a");
			String formattedDate = sdf.format(date);
			String newFile="tempwordfiles/"+formattedDate+"_"+wordFileName;
			String requestUrl = request.getRequestURL().toString();
			String newPath[]=requestUrl.split("jsplib_old/");
		//	String newWordFile=newPath[0]+"config/"+newFile;
			String newWordFile=path+newFile;
		//	System.out.println(newWordFile+" path "+path);

		//System.out.println(" newFile "+newFile);
			Map<String, String[]> inputParaNameValue = request.getParameterMap();
			String oldFileName=path+oldFile;
			String newFileName=path+newFile;
			resStr=callReport(oldFileName,newFileName,cn,inputParaNameValue,format);
		}
		catch(Exception e)
		{
			resStr="Error";
			System.out.println(resStr);
			insertProcess(resStr);
		}
    }
// start callReport
	public static  String  callReport(String oldFileName,String newFileName,Connection conn,Map<String,String[]> para,String format)
	{
		newFileNameStr=newFileName;

		try
		{
			cn=conn;
			seqNo=genrateSequence();
			String keyListStr=",allowFieldFocus.loguser,lbl_company,companyCode,lbl_entryby,lbl_entrydatelbl_authby,lbl_authdate";
			keyListStr=keyListStr+",lbl_entrystatus,dummyentrystatus,sessionid,conso_appl,suborgappro_appl,subldgappro_appl";
			keyListStr=keyListStr+",modtrace_gen,localeNameStr,helpKeyOne,helpKeyTwo,usrtype,authstr,authstrOld,recordStatus";
			keyListStr=keyListStr+",hid_all_str,hid_saveWith,hid_saveall_str,callUrl,callProc,docUrl,";
			Map<String, String[]> inputParaNameValue = new HashMap<String, String[]>();
			Set set = para.entrySet();
			Iterator it = set.iterator();
			insertProcess("in General format input variable replace");
			while (it.hasNext())
			{
				Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
				String paramName = entry.getKey();
				String[] paramValues = entry.getValue();
				String paramValue = paramValues[0];
				//paramName="~"+paramName+"~";
				if(paramValue==null)
				{
					paramValue="''";
				}
				//insertProcess("input paramName="+paramName+"input paramValue="+paramValue);
				//System.out.println("input paramName="+paramName+"input paramValue="+paramValue);
				if(paramName.indexOf(keyListStr)==-1 && paramName.indexOf("lbl_")!=0)
				 {
					inputParaNameValue.put(paramName,paramValues);
				 }
			}
			if(format.equalsIgnoreCase("G"))
			{
				generalFormat(oldFileName,newFileName,cn,inputParaNameValue);
			}
			else
			{
				prePrintedFormat(oldFileName,newFileName,cn,inputParaNameValue,format);
			}
			insertProcess("end callReport");
		}
		catch(Exception e)
		{
			resStr=" error in callReport function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return resStr;
	}
// end callReport

// start General format
	public static  void generalFormat(String oldFileName,String newFileName,Connection cn,Map<String, String[]> inputParaNameValue)
	{
		try
		{
			//insertProcess("start General format");
			String reporttaghdrQry="";
			PreparedStatement reporttaghdrQryPs=null;
			ResultSet reporttaghdrQryRs=null;

			// System.out.println("start create new document with contains of old document");
			XWPFDocument newDocument=createNewDocument(oldFileName,newFileName);
			// System.out.println("end create new document with contains of old document");
			InputStream oldFis = new FileInputStream(oldFileName);
			XWPFDocument oldDocument = new XWPFDocument(oldFis);

			//System.out.println("start replace input valiables");
			Set set = inputParaNameValue.entrySet();
			Iterator it = set.iterator();
			insertProcess("in General format input variable replace");
			while (it.hasNext())
			{
				Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
				String paramName = entry.getKey();
				String[] paramValues = entry.getValue();
				String paramValue = paramValues[0];
				paramName="~"+paramName+"~";
				if(paramValue==null)
				{
					paramValue="''";
				}
				insertProcess("input paramName="+paramName+"input paramValue="+paramValue);
				paraNameValue.put(paramName,paramValues);
				newDocument=replaceVariables(newDocument ,paramName,paramValue);
			}
			insertProcess("end in General format input variable replace");
			//System.out.println("end replace input valiables");

			//System.out.println(" start assign data variables");
			paraNameValue=getSetDataValueList(newDocument,paraNameValue,cn);
			//System.out.println(" end assign data variables");

			//System.out.println(" start assign data variables");
			newDocument=searchRno(newDocument);
			//System.out.println(" end assign data variables");

			//System.out.println("start get table name list");
			tableNameList=getTableNameList(newDocument);
			//System.out.println(" tableNameList="+tableNameList);

			if(tableNameList!="")
			{
				// System.out.println("start assign table data");
				try
				{
					newDocument=createTable(newFileName,oldDocument,newDocument,paraNameValue,cn);
				}
				catch(Exception e){}
				// System.out.println("end assign table data");

				// System.out.println("start save word document");
				newDocument=saveWordFile(newFileName,newDocument);
				// System.out.println("end save word document");

				// System.out.println("start createTableInCell");
				newDocument=createTableInCell(oldDocument,newDocument);
				// System.out.println("start createTableInCell");

				// System.out.println("start save word document");
				newDocument=saveWordFile(newFileName,newDocument);
				// System.out.println("end save word document");

				// System.out.println("start addTableInCell");
				newDocument=addTableInCell(oldDocument,newDocument);
				// System.out.println("start addTableInCell");

				// System.out.println("start save word document");
				newDocument=saveWordFile(newFileName,newDocument);
				// System.out.println("end save word document");

				// System.out.println("start setRepeatTableHeader");
				newDocument=setRepeatTableHeader(newDocument);
				// System.out.println("end setRepeatTableHeader");

				// System.out.println("start save word document");
				newDocument=saveWordFile(newFileName,newDocument);
				// System.out.println("end save word document");
			}

//System.out.println("start remove blank paragrapg");

			//System.out.println(" start condTextPrint find and replace");
			newDocument=condTextPrint(newDocument);
			//System.out.println(" end condTextPrint find and replace");

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			List<IBodyElement> bodyElements=newDocument.getBodyElements();
			int startIndex=bodyElements.size()-1;
			XWPFParagraph paragraph=null;
			String paragraphText=null;
			for ( int paraCnt = startIndex; paraCnt >= 0; paraCnt-- )
			{
				IBodyElement bodyElement=bodyElements.get(paraCnt);
				String elementType=bodyElement.getElementType().toString();
				paragraph=null;
				paragraphText=null;
				if(elementType.equalsIgnoreCase("PARAGRAPH"))
				{
					paragraph=(XWPFParagraph) bodyElement;
				}
				if(elementType.equalsIgnoreCase("TABLE"))
				{
					XWPFTable table=(XWPFTable) bodyElement;
					List<XWPFParagraph> paragraphs=table.getRow(0).getCell(0).getParagraphs();
					paragraph=paragraphs.get(0);
				}
				paragraphText=paragraph.getText();
				if(paragraphText.contains("###list###"))
				{
					//System.out.println(" after paragraphText="+paragraphText+"=paragraphText.length()="+paragraphText.length());
					newDocument.removeBodyElement(paraCnt);
				}
			}
			//System.out.println("end remove blank paragrapg");

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			// System.out.println("start remove tags");
			newDocument=removeParagraphs(newDocument);
			// System.out.println("end remove tags");

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			// System.out.println("start setPageHeaderFooter");
				newDocument=setPageHeaderFooter(newDocument,paraNameValue);
			// System.out.println("end setPageHeaderFooter");

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");
		}
		catch(Exception e)
		{
			resStr=" error in generalFormat function="+e.toString();
			System.out.println(resStr);
			insertProcess("resStr");
		}
	}
// end General format

// start Pre-printed
	public static  void prePrintedFormat(String oldFileName,String newFileName,Connection cn,Map<String, String[]> inputParaNameValue,String format)
	{
		try
		{
			insertProcess(" start prePrintedFormat");
			//Map<String, String[]> paraNameValue = new HashMap<String, String[]>();
			String reporttaghdrQry="";
			PreparedStatement reporttaghdrQryPs=null;
			ResultSet reporttaghdrQryRs=null;

			// System.out.println("start create new document with contains of old document");
			XWPFDocument newDocument=createNewDocument(oldFileName,newFileName);
			// System.out.println("end create new document with contains of old document");

			InputStream oldFis = new FileInputStream(oldFileName);
			XWPFDocument oldDocument = new XWPFDocument(oldFis);

			//System.out.println("start add input valiables");
			Set set = inputParaNameValue.entrySet();
			Iterator it = set.iterator();
			while (it.hasNext())
			{
				Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
				String paramName = entry.getKey();
				String[] paramValues = entry.getValue();
				String paramValue = paramValues[0];
				if(paramValue==null)
				{
					paramValue=" ";
				}
				paramName="~"+paramName+"~";
				paraNameValue.put(paramName,paramValues);
				insertProcess("input paramName="+paramName+"input paramValue="+paramValue);
			}
			//System.out.println("end replace add valiables");

			//System.out.println("start get table name list");
			tableNameList=getTableNameList(newDocument);
			//System.out.println(" tableNameList="+tableNameList);
			//System.out.println("end get table name list");
			String tableNameListArray[]=tableNameList.split("###");
			String tableParaArray[]=tableNameListArray[0].split("&");
			String parameterStr="X";
			try
			{
				parameterStr=tableNameList;
			}catch(Exception e1){parameterStr="";}

			String tableName=getTableName(tableNameListArray[0]);

			int noOfGroups=getNumberOfGroups(tableParaArray[0]);
			int numberofheaderrows=getNumberOfHeaderRows(tableParaArray[0]);

			String queryString=getQuery("T",tableName,parameterStr,paraNameValue,cn);

		 	System.out.println("queryString="+queryString);

			PreparedStatement queryStringPs=cn.prepareStatement(queryString);
			ResultSet queryStringRs=queryStringPs.executeQuery();

			PreparedStatement queryStringCntPs=cn.prepareStatement("select count(1) from ("+queryString+")");
			ResultSet queryStringCntRs=queryStringCntPs.executeQuery();
			int noOfRecords=0;
			if(queryStringCntRs.next())
			{
				noOfRecords=queryStringCntRs.getInt(1);
			}
			System.out.println("noOfRecords="+noOfRecords);
			//List<XWPFTable> oldTables = newDocument.getTables();
			List<XWPFTable> oldTables = oldDocument.getTables();
			List<XWPFTable> newTables = newDocument.getTables();
			List<XWPFParagraph> oldParagraphs=oldDocument.getParagraphs();
			List<IBodyElement> bodyElements=oldDocument.getBodyElements();

			ResultSetMetaData rsmd= queryStringRs.getMetaData();
			int noOfColumns=rsmd.getColumnCount();
			int groupNo=1;
			int tableNo=0;
			int flag=0;
			System.out.println("start in prePrintedFormat noOfGroups="+noOfGroups);
			if(format.equalsIgnoreCase("P"))
			{
				for(int recordCnt=0;recordCnt<noOfRecords;recordCnt++)
				{
					if(groupNo>noOfGroups)
					{
						groupNo=1;
						addBodyElements(newDocument,oldDocument,oldTables,oldParagraphs,bodyElements,tableNo);
					}
					groupNo++;
					tableNo++;
				}//for(int recordCnt=0;recordCnt<noOfRecords;recordCnt++)
			}
			else
			{
				tableNo=0;
				for(int recordCnt=0;recordCnt<noOfRecords-1;recordCnt++)
				{
					if(groupNo>noOfGroups)
					{
						groupNo=1;
						XWPFTable oldTable = oldTables.get(0);
						XWPFTable newTable = newTables.get(0);
						XWPFTableRow oldTableRow = oldTable.getRow(0);
						newTable.addRow(oldTableRow);
					}
					groupNo++;
				}//for(int recordCnt=0;recordCnt<noOfRecords;recordCnt++)
			}
			tableNo=0;
			queryStringCntPs.close();
			queryStringCntRs.close();

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			InputStream newFis = new FileInputStream(newFileName);
			newDocument = new XWPFDocument(newFis);
			groupNo=1;
			int recordNo=0;
			tableNo=0;
			List<XWPFTable> tables = newDocument.getTables();
			while(queryStringRs.next())
			{
				for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
				{
					String columnName=rsmd.getColumnName(columnCnt);
					String tagIdStr="~"+groupNo+":"+tableName+"."+columnName+"~";
					String tagValue=queryStringRs.getString(columnName);
					try
					{
						if(tagValue==null)
						{
							tagValue="''";
						}
					}
					catch(Exception e)
					{
						tagValue="''";
					}
					//newDocument=replaceVariables(newDocument,tagIdStr,tagValue);
					if(format.equalsIgnoreCase("P"))
					{
						//System.out.println("tableNo="+tableNo+" tagIdStr="+tagIdStr+" tagValue="+tagValue);
						XWPFTable table=tables.get(tableNo);
						newDocument=replaceTableData(newDocument,table,-1,tagIdStr,tagValue,0,tableName);
					}
					else
					{
						//System.out.println("recordNo="+recordNo+" tagIdStr="+tagIdStr+" tagValue="+tagValue);
						XWPFTable table=tables.get(0);
						newDocument=replaceTableData(newDocument,table,recordNo,tagIdStr,tagValue,numberofheaderrows,tableName);
					}
				}
				groupNo++;
				if(format.equalsIgnoreCase("P"))
				{
					tableNo++;
				}
				if(groupNo>noOfGroups)
				{
					groupNo=1;
					recordNo++;
				}
			}
			if(format.equalsIgnoreCase("P"))
			{
				//System.out.println("start remove blank table");
				int startIndex=bodyElements.size()-1;
				for ( int elementCnt = startIndex; elementCnt >= tableNo; elementCnt-- )
				{
					IBodyElement bodyElement=bodyElements.get(elementCnt);
					String elementType=bodyElement.getElementType().toString();
					if(elementType.equalsIgnoreCase("TABLE"))
					{
						XWPFTable table=(XWPFTable) bodyElement;
						newDocument.removeBodyElement(elementCnt);
					}
				}
				//System.out.println("end remove blank table");
			}

			queryStringPs.close();
			queryStringRs.close();

			// System.out.println("start remove tags");
			newDocument=removeParagraphs(newDocument);
			// System.out.println("end remove tags");

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			System.out.println(" end prePrintedFormat");
			insertProcess(" end prePrintedFormat");
		}
		catch(Exception e)
		{
			resStr=" error in prePrintedReport function="+e.toString();
			insertProcess(resStr);
			System.out.println(resStr);
		}
	}

// end prePrinted

// start createNewDocument
  public static XWPFDocument createNewDocument(String oldFileName,String newFileName)
	{
		XWPFDocument newDocument = null;
		//insertProcess("start createNewDocument");
		try
		{
			InputStream oldFis = new FileInputStream(oldFileName);
			XWPFDocument oldDocument = new XWPFDocument(oldFis);
			FileOutputStream outStream = new FileOutputStream(newFileName);
			oldDocument.write(outStream);
			outStream.close();
			InputStream newFis = new FileInputStream(newFileName);
			newDocument = new XWPFDocument(newFis);
			//insertProcess("end createNewDocument");
		}
		catch(Exception e)
		{
			resStr=" error in createNewDocument function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return newDocument;
	}
//end createNewDocument

//start saveWordFile
    public static XWPFDocument saveWordFile(String fileName, XWPFDocument doc) throws FileNotFoundException, IOException{
        FileOutputStream out = null;
        //insertProcess("start saveWordFile");
        try{
            out = new FileOutputStream(fileName);
            doc.write(out);
            //insertProcess("end saveWordFile");
        }
        catch(Exception e)
        {
            out.close();
            resStr=" error in saveWordFile function="+e.toString();
            System.out.println(resStr);
            insertProcess(resStr);
        }
        return doc;
    }
//end saveWordFile

// start getSetDataValueList
	public static Map<String, String[]> getSetDataValueList(XWPFDocument newDocument,Map<String, String[]> keyValueList,Connection cn)
	{
		//insertProcess("start getSetDataValueList");
		//System.out.println("start getSetDataValueList");
		try
		{
			List<XWPFParagraph> paragraphs= newDocument.getParagraphs();
			int dataTagCnt=0;
			//System.out.println("in getSetDataValueList paragraphs.size()="+paragraphs.size());
			for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
			{
				XWPFParagraph paragraph = paragraphs.get(paraNo);
				String paraText=paragraph.getText();
				String para=paragraph.getText();
				String tagId="";
				String tagType="D";
				String starTag="</"+tagType+"/";
				String endTag="/>";
				//insertProcess("in getSetDataValueList paraText="+paraText);
				//System.out.println("in getSetDataValueList paraText="+paraText);
				if(paraText.contains(starTag) && paraText.contains(endTag))
				{
					paraText=paraText.replaceAll("(?i)"+starTag,"");
					paraText=paraText.replaceAll(endTag,"");
					String idAndParameter[]=paraText.split("&");
					//System.out.println("idAndParameter[0]="+idAndParameter[0]);
					if(idAndParameter[0].indexOf(".")==-1)
					{
						tagId=idAndParameter[0];
						String parameterStr="X";
						try
						{
							parameterStr=para;
						}catch(Exception e1){parameterStr="";}
						String queryString=getQuery(tagType,tagId,parameterStr,keyValueList,cn);
						//System.out.println("in getSetDataValueList queryString="+queryString);
						insertProcess("in getSetDataValueList tagId="+tagId+" queryString="+queryString);
						PreparedStatement queryStringPs=cn.prepareStatement(queryString);
						ResultSet queryStringRs=queryStringPs.executeQuery();
						ResultSetMetaData rsmd= queryStringRs.getMetaData();
						int noOfColumns=rsmd.getColumnCount();
						int recordCnt=0;
						while(queryStringRs.next())
						{
							//ResultSetMetaData rsmd= queryStringRs.getMetaData();
							for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
							{
								String columnName=rsmd.getColumnName(columnCnt);
								String tagIdStr=tagId+"."+columnName;
								String tagValue=queryStringRs.getString(columnName);
								if(tagValue==null)
								{
									tagValue=" ";
								}
								String []value={tagValue};
								//System.out.println("tagType="+tagType+" tagId="+tagId+" tagIdStr="+tagIdStr+" value[0]="+value[0]);
								keyValueList.put(tagIdStr,value);
								tagIdStr=starTag+tagIdStr+endTag;
								//System.out.println("in getkeyValueList tagType="+tagType+"==="+"tagIdStr="+tagIdStr);
								if(tagType.equalsIgnoreCase("D"))
								{
									insertProcess("in getSetDataValueList tagIdStr="+tagIdStr+" value[0]="+value[0]);
									newDocument=replaceVariables(newDocument,tagIdStr,value[0]);
								}
							}
							recordCnt++;
						}//end while if(queryStringRs.next())
						if(recordCnt==0)
						{
							for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
							{
								String columnName=rsmd.getColumnName(columnCnt);
								String tagIdStr=tagId+"."+columnName;
								String tagValue=" ";
								String []value={tagValue};
								//System.out.println("tagType="+tagType+" tagId="+tagId+" tagIdStr="+tagIdStr+" value[0]="+value[0]);
								keyValueList.put(tagIdStr,value);
								tagIdStr=starTag+tagIdStr+endTag;
								//System.out.println("in getkeyValueList tagType="+tagType+"==="+"tagIdStr="+tagIdStr);
								if(tagType.equalsIgnoreCase("D"))
								{
									insertProcess("in getSetDataValueList tagIdStr="+tagIdStr+" value[0]="+value[0]);
									newDocument=replaceVariables(newDocument,tagIdStr,value[0]);
								}
							}
						}//end if(recordCnt==0)
						queryStringPs.close();
						queryStringRs.close();
					}// end if(idAndParameter[0].indexOf(".")==-1)
					String paraStr[]={paraText};
				}// end if(paraText.contains(starTag) && paraText.contains(endTag))
				//insertProcess("end getkeyValueList");
		  }//end for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
	  }
	  catch(Exception e)
	  {
		  	resStr=" error in getSetDataValueList function="+e.toString();
		  	System.out.println(resStr);
		  	insertProcess(resStr);
	  }
	 //System.out.println("end getSetDataValueList");
	  return keyValueList;
	}
// end getkeyValueList

//start getKeysFromValue
	public static String getKeysFromValue(String parameterName,Map<String, String[]> map)
	{
		//insertProcess("start getKeysFromValue");
		String parameterValue="";
		try
		{
			Set set = map.entrySet();
			Iterator it = set.iterator();
			while (it.hasNext())
			{
				Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
				//parameterName = entry.getKey();
				if(parameterName.equalsIgnoreCase(entry.getKey()))
				{
					String[] parameterValues = entry.getValue();
					parameterValue = parameterValues[0];
					break;
				}
			}
			//insertProcess("end getKeysFromValue");
		}
		catch(Exception e)
		{
			resStr="error in getKeysFromValue function parameterName="+parameterName+" parameterValue="+parameterValue+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return parameterValue;
	}
//end getKeysFromValue

// start replaceVariables
	public static XWPFDocument replaceVariables(XWPFDocument newDocument ,String findText, String replaceText)
	{
		//insertProcess("start replaceVariables");
		try
		{
			List<XWPFParagraph> paragraphs= newDocument.getParagraphs();
			for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
			{
				XWPFParagraph paragraph = paragraphs.get(paraNo);
				String paraText=paragraph.getText();
				String paraTextLwCase=paraText.toLowerCase();
				String findTextLwCase=findText.toLowerCase();

				if(paraTextLwCase.contains(findTextLwCase))
				{
					paraText=paraText.replaceAll("(?i)"+findText, replaceText);
					List<XWPFRun> runs = paragraph.getRuns();
					String word="";
					XWPFRun run =null;
					for (int r=0; r<runs.size();r++)
					{
						run =runs.get(r);
						word=word+run.getText(0);
					}
					//System.out.println(" word="+word+" findText="+findText);
					insertProcess(" replaceVariables word="+word+" findText="+findText+" replaceText="+replaceText);
					if(word.contains(findText))
					{
						for (int r=0; r<runs.size();r++)
						{
							run =runs.get(r);
							run.setText("",0);
						}
						//System.out.println("in replaceVariables findText="+findText+" replaceText="+replaceText);
						insertProcess(" replaceVariables findText="+findText+" replaceText="+replaceText);
						if(replaceText!=null)
						{
							word=word.replaceAll("(?i)"+findText,replaceText);
							run.setText(word,0);
						}
					}
				}
			}
			//insertProcess("end replaceVariables");
		}
		catch(Exception e)
		{
			resStr=" error in replaceVariables function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return newDocument ;
	}
// end replaceVariables

//start getNumberOfGroups
	public static  int getNumberOfGroups(String tableTagString)
	{
		int numberOfGroups=0;
		try
		{
			String tableNameArray[]=tableTagString.split("group");
			String tableName=tableNameArray[0];
			tableName=tableName.replaceAll(":","");
			tableName=tableName.replaceAll("(?)norepeat","");
			tableName=tableName.replaceAll("(?)repeat","");
			tableName=tableName.replaceAll("</T/","");
			tableName=tableName.replaceAll("/>","");
			tableNameArray[1]=tableNameArray[1].replaceAll("/>","");
			tableNameArray[1]=tableNameArray[1].trim();
			String groupStr[]=tableNameArray[1].split("&");
			groupStr[0]=groupStr[0].replaceAll("=","");
			numberOfGroups=Integer.parseInt(groupStr[0]);
		}
		catch(Exception e)
		{
			resStr="error in getNumberOfGroups function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return numberOfGroups;
	}
//end getNumberOfGroups

// start addBodyElements
public static XWPFDocument addBodyElements(XWPFDocument newDocument,XWPFDocument oldDocument,List<XWPFTable> oldTables,List<XWPFParagraph> oldParagraphs,List<IBodyElement> bodyElements,int tableNo)
{
	try
	{
		//insertProcess("start addBodyElements");
		int groupNo=1;
		List<XWPFParagraph> newParagraphs= newDocument.getParagraphs();
		XWPFParagraph newParagraph= newParagraphs.get(newParagraphs.size()-1);
		//newParagraph.setPageBreak(true);
		int oldTableCnt=0;
		int oldParaCnt=0;
		for(int cnt=0;cnt<bodyElements.size();cnt++)
		{
			IBodyElement bodyElement=bodyElements.get(cnt);
			String elementType=bodyElement.getElementType().toString();
			//System.out.println("bodyElement.getElementType()="+bodyElement.getElementType());
			insertProcess("in addBodyElements cnt="+cnt+" elementType="+elementType);
			if(elementType.equalsIgnoreCase("PARAGRAPH"))
			{
				newDocument=addOldParagraphs(newDocument,oldDocument,oldParaCnt,oldParagraphs);
				oldParaCnt++;
			}
			if(elementType.equalsIgnoreCase("TABLE"))
			{
				newDocument=addOldTables(newDocument,oldDocument,oldTableCnt,tableNo,oldTables);
				oldTableCnt++;
			}
		}
		//insertProcess("end addBodyElements");
	}
	catch(Exception e)
	{
		resStr=" error in addBodyElements function="+e.toString();
		System.out.println(resStr);
		insertProcess("resStr");
	}
	return newDocument ;
}
// end addBodyElements

// start addOldParagraphs
public static XWPFDocument addOldParagraphs(XWPFDocument newDocument,XWPFDocument oldDocument,int oldParaCnt,List<XWPFParagraph> oldParagraphs)
{
	try
	{
		//insertProcess("start addOldParagraphs");
		XWPFParagraph paragraph=newDocument.createParagraph();
		List<XWPFParagraph> newParagraphs= newDocument.getParagraphs();
		XWPFParagraph oldParagraph=newParagraphs.get(oldParaCnt);
		newDocument.setParagraph(oldParagraph,newParagraphs.size()-1);
		//insertProcess("end addOldParagraphs");
	}
	catch(Exception e)
	{
		resStr=" error in addOldParagraphs function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument ;
}
// end addOldParagraphs

//start addOldTables
public static XWPFDocument addOldTables(XWPFDocument newDocument,XWPFDocument oldDocument,int oldTableCnt,int tableNo,List<XWPFTable> oldTables)
{
	try
	{
		//insertProcess("start addOldTables");
		XWPFTable oldTable = oldTables.get(oldTableCnt);
		XWPFTableRow oldTableRow = oldTable.getRow(0);
		List<XWPFTableRow> oldTablesRows = oldTable.getRows();
		List<XWPFTableCell> oldTablesCell = oldTableRow.getTableCells();
		int numberOfRows=oldTablesRows.size();
		int numberOfCells= oldTablesCell.size();
		XWPFTable newTable = newDocument.createTable(numberOfRows,numberOfCells);
		List<XWPFTable> oldTables_1 = newDocument.getTables();
		int pos=oldTableCnt+tableNo;
		//System.out.println(pos+"==="+oldTableCnt+"==="+tableNo+"=="+newDocument.getPosOfTable(newTable)+"==="+oldTables_1.size());
		newDocument.setTable(pos,oldTable);
		//insertProcess("end addOldTables");
	}
	catch(Exception e)
	{
		resStr=" error in addOldTables function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument ;
}
//end addOldTables

//start getTableNameList
	public static String getTableNameList(XWPFDocument newDocument)
	{
		//insertProcess("start getTableNameList");
		String tableNameList="";
		try
		{
			List<XWPFParagraph> paragraphs= newDocument.getParagraphs();
			for (int paraNo=0; paraNo<paragraphs.size();paraNo++)
			{
				XWPFParagraph paragraph = paragraphs.get(paraNo);
				String paraText=paragraph.getText();
				if(paraText.contains("</T/") && paraText.contains("/>"))// && paraText.contains(":close"))
				{
					if(!paraText.contains(":close"))
					{
						//System.out.println("in getTableNameList paraText="+paraText);
						tableNameList=tableNameList+paraText+"###";
						insertProcess("in getTableNameList tableNameList="+tableNameList);
					}
				}
			}
			//insertProcess("end getTableNameList");
		}
		catch(Exception e)
		{
		  	resStr=" error in getTableNameList function="+e.toString();
		  	System.out.println(resStr);
		  	insertProcess(resStr);
		}
		return tableNameList ;
	}
//end getTableNameList

//start getTableName
	public static  String getTableName(String tableTagString)
	{
		String tableName="";
		try
		{
			//System.out.println("in getTableName tableTagString="+tableTagString);
			String tableNameStrArray[]=tableTagString.split(":");
			tableName=tableNameStrArray[0];
			tableName=tableName.replaceAll("(?i)</T/","");
			tableName=tableName.replaceAll("/>","");
			tableName=tableName.trim();
			//System.out.println("in getTableName tableName="+tableName);
		}
		catch(Exception e)
		{
			resStr="error in getTableName function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return tableName;
	}
//end getTableName

//start isRepeatHeader
	public static  boolean isRepeatHeader(String tableTagString)
	{
		boolean repeat=false;
		try
		{
			if(tableTagString.indexOf("norepeat")!=-1)
			{
				tableTagString=tableTagString.replaceAll("(?i):norepeat","");
				repeat=false;
			}
			if(tableTagString.indexOf("repeat")!=-1)
			{
				tableTagString=tableTagString.replaceAll("(?i):repeat","");
				repeat=true;
			}
		}
		catch(Exception e)
		{
			resStr="error in isRepeatHeader function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return repeat;
	}
//end isRepeatHeader

//start getNumberOfHeaderRows
	public static  int getNumberOfHeaderRows(String tableTagString)
	{
		int numberOfHeaderRows=1;
		try
		{
			if(tableTagString!=null)
			{
				String tableTagStr=tableTagString.toLowerCase();
				if(tableTagStr.contains("numberofheaderrows"))
				{
					String tableNameArray[]=tableTagStr.split("numberofheaderrows");
					String numberOfHeaderRowsStr[]=tableNameArray[1].split("&");
					numberOfHeaderRowsStr[0]=numberOfHeaderRowsStr[0].replaceAll("=","");
					numberOfHeaderRowsStr[0]=numberOfHeaderRowsStr[0].replaceAll("/>","");
					numberOfHeaderRows=Integer.parseInt(numberOfHeaderRowsStr[0]);
				}
			}
		}
		catch(Exception e)
		{
			resStr="error in getNumberOfGroups function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		//System.out.println(tableTagString+"==="+numberOfHeaderRows);
		return numberOfHeaderRows;
}
//end getNumberOfHeaderRows

// start createTable
	public static XWPFDocument createTable(String newFileName,XWPFDocument oldDocument,XWPFDocument newDocument,Map<String, String[]> keyValueList,Connection cn)
	{
		//insertProcess("start createTable");
		String tableName="";
		String queryString="";
		int tableCnt=0;
		try
		{

			 //System.out.println("Start table row add and assign data"+tableNameList);
			String tableNameListArray[]=tableNameList.split("###");
			tableCnt=0;
			for(int tableNo=0;tableNo<tableNameListArray.length;tableNo++)
			{
				tableName=tableNameListArray[tableNo];
				String para=tableName;
				//System.out.println("in create table tableName ="+tableName);
				String tableNameArray[]=tableName.split("&");
				tableName=getTableName(tableNameArray[0]);
				String parameterStr="X";
				try
				{
					parameterStr=para;
				}catch(Exception e1){parameterStr="";}
				//newDocument=replaceVariables(newDocument ,tableName," ");
				tableName=tableName.replaceAll("(?i):norepeat","");
				tableName=tableName.replaceAll("(?i):repeat","");
				tableName=tableName.trim();
				insertProcess("in createTable tableName="+tableName);
				//System.out.println(" tableName="+tableName);

				int rowCount=0;
				String tagId=tableName;
				String tagType="T";
				queryString=getQuery(tagType,tagId,parameterStr,keyValueList,cn);
				insertProcess("in createTable tableName="+tableName+" queryString="+queryString);
				// System.out.println("start get number of rows");
				//System.out.println(tagId+" queryString="+queryString);
				String queryStringCnt="select count(1) cnt from ("+queryString+")";
				PreparedStatement queryStringCntPs=cn.prepareStatement(queryStringCnt);
				ResultSet queryStringCntRs=queryStringCntPs.executeQuery();
				if(queryStringCntRs.next())
				{
					rowCount=queryStringCntRs.getInt(1)-1;
				}// end if(queryStringCntRs.next())
				queryStringCntPs.close();
				queryStringCntRs.close();
				// System.out.println("end  get number of rows");

				// System.out.println("start addRows in table");
				newDocument =addRows(oldDocument,newDocument,tableCnt,rowCount,para);
				// System.out.println("end addRows in table");
				tableCnt++;
			}

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileName,newDocument);
			// System.out.println("end save word document");

			InputStream newFis = new FileInputStream(newFileName);
			newDocument = new XWPFDocument(newFis);

			List<XWPFTable> tables=newDocument.getTables();
			tableCnt=0;
			for(int tableNo=0;tableNo<tableNameListArray.length;tableNo++)
			{
				tableName=tableNameListArray[tableNo];
				String para=tableName;
				String tableNameArray[]=tableName.split("&");
				tableName=getTableName(tableNameArray[0]);
				//System.out.println("in create table tableName ="+tableName);
				String parameterStr="X";
				try
				{
					parameterStr=para;
				}catch(Exception e1){parameterStr="";}
				//newDocument=replaceVariables(newDocument ,tableName," ");
				boolean repeat=isRepeatHeader(para);
				int numberOfHeaderRows =getNumberOfHeaderRows(tableNameArray[0]);
				//System.out.println("in create table tableName ="+tableName);

				//System.out.println("start assign table data");
				String tagId=tableName;
				String tagType="T";
				queryString=getQuery(tagType,tagId,parameterStr,keyValueList,cn);
			//System.out.println("in create table queryString ="+queryString);
				PreparedStatement queryStringPs=cn.prepareStatement(queryString);
				ResultSet queryStringRs=queryStringPs.executeQuery();
				ResultSetMetaData rsmd= queryStringRs.getMetaData();
				int noOfColumns=rsmd.getColumnCount();
				int recordNo=numberOfHeaderRows;
				boolean recordExist=false;
				//System.out.println(" in create table tableName="+tableName+" numberOfHeaderRows ="+numberOfHeaderRows);
				String value=getKeysFromValue(tableName,tableNameRows);
				String[] valueArray=value.split("###");

				int rowCount=Integer.parseInt(valueArray[1]);
				rowCount=(rowCount==0) ? 1 : rowCount;
				//System.out.println("in create table  tablename="+tableName+" rowCount="+rowCount+" recordNo="+recordNo+"==="+valueArray[0]+"==="+valueArray[1]+"==="+value);
				XWPFTable table=tables.get(tableCnt);
				while(queryStringRs.next())
				{
					for(int rno=0;rno<rowCount;rno++)
					{
						String tagIdStr="";
						String tagValue="";
						for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
						{
							String columnName=rsmd.getColumnName(columnCnt);
							tagIdStr="~"+tableName+"."+columnName+"~";
							tagValue=queryStringRs.getString(columnName);
							//System.out.println("in create table  columnName="+columnName+" tagIdStr="+tagIdStr+" tagValue="+tagValue+" tableCnt="+tableCnt);
							newDocument=replaceTableData(newDocument,table,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
							tagIdStr="~"+columnName+"~";
							newDocument=replaceTableData(newDocument,table,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
						}
						tagIdStr="~"+"rno.";
						tagValue=recordNo+"";
						newDocument=replaceTableData(newDocument,table,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
					}
					recordNo=recordNo+rowCount;
					recordExist=true;
				}//end while(queryStringRs.next())
				if(!recordExist)
				{
					newDocument=nullValueAssign(newDocument,table,tableName,recordNo,numberOfHeaderRows,rsmd);
				}
				// System.out.println("end assign table data");
				queryStringPs.close();
				queryStringRs.close();
				tableCnt++;
			}//for(int tableNo=0;tableNo<tableNameListArray.length;tableNo++)
			//insertProcess("end createTable");

			// System.out.println("end table row add and assign data");
		}
		catch(Exception e)
		{
		  	resStr=" error in createTable function= table="+tableName+" queryString="+queryString +" error="+e.toString();
		  	System.out.println(resStr);
		  	insertProcess(resStr);
		}
		return newDocument;
	}
// end createTable


//start condTextPrint
 public static XWPFDocument condTextPrint(XWPFDocument newDocument)
 {
	try
	{
		//List<XWPFParagraph> paragraphs=newDocument.getParagraphs();
		List<IBodyElement> bodyElements=newDocument.getBodyElements();
		int removeParaCnt=0;
		int ifNo=0;
		int ifFlag=0;
		int elseIfFlag=0;
		int elseFlag=0;
		//int paraSize=paragraphs.size();
		int eleSize=bodyElements.size();
		XWPFParagraph paragraph=null;
		String paraText=null;
		//for (XWPFParagraph paragraph: newDocument.getParagraphs())
		for(int paraCount=0;paraCount<eleSize;paraCount++)
		{
			IBodyElement bodyElement=bodyElements.get(paraCount);
			String elementType=bodyElement.getElementType().toString();
			if(elementType.equalsIgnoreCase("PARAGRAPH"))
			{
				paragraph=(XWPFParagraph) bodyElement;
				paraText=paragraph.getText();
			}
			else if(elementType.equalsIgnoreCase("TABLE"))
			{
				XWPFTable table=(XWPFTable) bodyElement;
				List<XWPFParagraph> paragraphs=table.getRow(0).getCell(0).getParagraphs();
				paragraph=paragraphs.get(0);
				paraText=paragraph.getText();
			}

			//XWPFParagraph paragraph=paragraphs.get(paraCount);
			//String paraText=paragraph.getText();
			if(paraText!=null)
			{
				String paraTextLcase=paraText.toLowerCase();
				if(paraTextLcase.contains("</case/") && paraTextLcase.contains("/end/>"))
				{
					try
					{
						paraText=valueReplaceInQuery("",paraNameValue,paraText);
					}catch(Exception e){}
					String paraTextCaseBt=" ";
					try
					{
						paraTextCaseBt=paraText.substring(paraTextLcase.indexOf("</case/"),paraTextLcase.indexOf("/end/>")+6);
					}catch(Exception e){System.out.println("before text"+e.toString());}
					//System.out.println("in condTextPrint paraTextCaseBt="+ paraTextCaseBt);
					String paraTextbf=paraText.substring(0,paraTextLcase.indexOf("</case/"));
					//System.out.println("in condTextPrint paraTextbf="+ paraTextbf);
					String paraTextAf=" ";
					try
					{
						paraTextAf=paraText.substring(paraTextLcase.indexOf("/end/>")+6);
					}catch(Exception e){System.out.println("after text"+e.toString());}
					//System.out.println("in condTextPrint paraTextAf="+ paraTextAf);
					String queryString=paraTextCaseBt;//paraText;
					String caseStr="(?i)</case/";
					String endStr="(?i)/end/>";
					queryString=queryString.replaceAll(caseStr,"case");
					queryString=queryString.replaceAll(endStr,"end");
					queryString=queryString.replaceAll(":","'");
					queryString="select "+queryString+" col1 from dual";
					//System.out.println("in condTextPrint queryString="+ queryString);
					insertProcess("in condTextPrint case="+queryString);
					try
					{
						PreparedStatement queryStringPs=cn.prepareStatement(queryString);
						ResultSet queryStringRs=queryStringPs.executeQuery();
						if(queryStringRs.next())
						{
							String valueStr=queryStringRs.getString(1);
							//System.out.println("in condTextPrint valueStr="+ valueStr);
							//System.out.println("in condTextPrint paraText="+ paraText);
							//newDocument=replaceVariables(newDocument ,paraText,valueStr);
							List<XWPFRun> runs = paragraph.getRuns();
							int runsSize=runs.size();
							XWPFRun run =null;
							for (int r=runsSize-1; r>=0;r--)
							{
								run =runs.get(r);
								run.setText("",0);
								//paragraph.removeRun(r);
							}
							run.setText(paraTextbf+valueStr+paraTextAf,0);
						}
					}catch(Exception e){insertProcess("in condTextPrint case="+queryString+" error "+e.toString());}

				}

				String ifStr="</if"+ifNo+"/";
				String elseIfStr="</elseif"+ifNo+"/";
				String elseStr="</else"+ifNo+"/>";
				String endIfStr="</endif"+ifNo+"/>";
				//System.out.println("in condTextPrint paraTextLcase="+paraTextLcase+"=removeParaCnt="+removeParaCnt);
				if(paraTextLcase.contains(ifStr))
				{

					String queryString=paraText;
					queryString=queryString.replaceAll("(?i)"+ifStr,"");
					queryString=queryString.replaceAll("(?i)/>","");
					queryString=queryString.replaceAll("(?i):","'");
					queryString="select count(*) from dual where "+queryString;
					insertProcess(ifStr+"="+queryString);
					int cnt=0;
					try
					{
						//System.out.println("in condTextPrint ifStr="+ifStr+" queryString="+queryString);
						PreparedStatement queryStringPs=cn.prepareStatement(queryString);
						ResultSet queryStringRs=queryStringPs.executeQuery();
						queryStringRs.next();
						cnt=queryStringRs.getInt(1);
					}catch(Exception e){cnt=0;}
					if(cnt==0)
					{
						removeParaCnt=1;
					}
					else
					{
						ifFlag=1;
						removeParaCnt=0;
					}
				}
				if(paraTextLcase.contains(elseIfStr))
				{
					if(ifFlag==0)
					{
						String queryString=paraText;
						queryString=queryString.replaceAll("(?i)"+elseIfStr,"");
						queryString=queryString.replaceAll("(?i)/>","");
						queryString=queryString.replaceAll("(?i):","'");
						queryString="select count(*) from dual where "+queryString;
						insertProcess(elseIfStr+"="+queryString);
						int cnt=0;
						try
						{
						//System.out.println("in condTextPrint elseIfStr"+elseIfStr+" queryString="+queryString);
							PreparedStatement queryStringPs=cn.prepareStatement(queryString);
							ResultSet queryStringRs=queryStringPs.executeQuery();
							queryStringRs.next();
							cnt=queryStringRs.getInt(1);
						}catch(Exception e){cnt=0;}
						if(cnt==0)
						{
							removeParaCnt=1;
						}
						else
						{
							elseIfFlag=1;
							removeParaCnt=0;
						}
					}
					if(ifFlag==1)
					{
						elseIfFlag=1;
						removeParaCnt=1;
					}
				}
				if(paraTextLcase.contains(elseStr))
				{
					if(ifFlag==0 && elseIfFlag==0)
					{
						removeParaCnt=0;
						elseFlag=1;
					}
					else
					{
						removeParaCnt=1;
					}
				}
				if(removeParaCnt==1 || (paraTextLcase.contains(ifStr) || paraTextLcase.contains(elseIfStr) || paraTextLcase.contains(elseStr) || paraTextLcase.contains(endIfStr)))
				{
					List<XWPFRun> runs = paragraph.getRuns();
					int runsSize=runs.size();
					XWPFRun run =null;
					for (int r=runsSize-1; r>=0;r--)
					{
						run =runs.get(r);
						run.setText("",0);
						//paragraph.removeRun(r);
					}
					try
					{
						run.setText("###list###",0);
					}catch(Exception e){}
				}
				//System.out.println("in condTextPrint removeParaCnt="+removeParaCnt+" paraText="+paraText+" ifFlag="+ifFlag+" elseIfFlag="+elseIfFlag+" elseFlag="+elseFlag);
				if(paraTextLcase.contains(endIfStr))
				{
					removeParaCnt=0;
					ifFlag=0;
					elseIfFlag=0;
					elseFlag=0;
					ifNo++;
				}
			}
		}//end for(int paraCount=0;paraCount<eleSize;paraCount++)
	}
	catch(Exception e)
	{
		resStr=" error in condTextPrint function "+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument;
}
//end condTextPrint


//start searchRno
 public static XWPFDocument searchRno(XWPFDocument newDocument)
 {
	try
	{
		int paraCnt=0;
		for (XWPFParagraph paragraph: newDocument.getParagraphs())
		{
			String paraText=paragraph.getText();
			if(paraText!=null && paraText.contains("~rno."))
			{
				String rnoIdStr=setRnoIdValue(paraText,paraCnt);
				paraCnt++;
				String rnoIdStrArray[]=rnoIdStr.split("###");
				String findText=rnoIdStrArray[0];
				String replaceText=getKeysFromValue(rnoIdStrArray[1],rnoMap);
				List<XWPFRun> runs = paragraph.getRuns();
				String word="";
				XWPFRun run =null;
				for (int r=0; r<runs.size();r++)
				{
					run =runs.get(r);
					word=word+run.getText(0);
				}
				//System.out.println(" word="+word+" findText="+findText);
				insertProcess(" searchRno word="+word+" findText="+findText+" replaceText="+replaceText);
				if(word.contains(findText))
				{
					for (int r=0; r<runs.size();r++)
					{
						run =runs.get(r);
						run.setText("",0);
					}
					//System.out.println("in searchRno findText="+findText+" replaceText="+replaceText);
					insertProcess(" searchRno findText="+findText+" replaceText="+replaceText);
					if(replaceText!=null)
					{
						word=word.replaceAll("(?i)"+findText,replaceText);
						run.setText(word,0);
					}
				}

			}
		}//end for (XWPFParagraph paragraph: newDocument.getParagraphs())
	}
	catch(Exception e)
	{
		resStr=" error in searchRno function "+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument;
}
//end searchRno


//start setRnoIdValue
 public static String setRnoIdValue(String rnoStr,int paraCnt)
 {
	String rnoIdStr="";
	try
	{
		String rnoArray[]=rnoStr.split("~rno.");
		for(int i=1;i<rnoArray.length;i++)
		{
			String rnoStrArray[]=rnoArray[i].split("~");
			rnoIdStr="~rno."+rnoStrArray[0]+"~";
			String rnoId=rnoStrArray[0].replaceAll("(?i)/noreset","");
			rnoId=rnoId.replaceAll("(?i)/reset","");
			String rnoValue[]={"1"};
			String value=getKeysFromValue(rnoId,rnoMap);
			//System.out.println(" rnoId "+rnoId+" value "+value);
			if(value==null || value=="" || paraCnt==0)
			{
				rnoMap.put(rnoId,rnoValue);
			}
			else
			{
				int srno=Integer.parseInt(value);
				if(rnoIdStr.contains("noreset"))
				{
					srno=srno+1;
					rnoValue[0]=srno+"";
				}
				else if(rnoIdStr.contains("reset"))
				{
					rnoValue[0]="1";
				}
				else
				{
					rnoValue[0]="1";
				}
				rnoMap.put(rnoId,rnoValue);
			}
			rnoIdStr=rnoIdStr+"###"+rnoId;
		}
	}
	catch(Exception e)
	{
		resStr=" error in setRnoIdValue function rnoStr="+rnoStr+" "+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return rnoIdStr;
}
//end getSetRnoIdValue

// start createTableInCell
 public static XWPFDocument createTableInCell(XWPFDocument oldDocument,XWPFDocument newDocument)
 {
	try
	{
		// System.out.println("start createTableInCell ");
		//insertProcess("start createTableInCell");
		// System.out.println("start in createTableInCell add row in cell table  ");
		List<XWPFTable> oldTables=oldDocument.getTables();
		List<XWPFTable> newTables=newDocument.getTables();
		String tableNameListArray[]=tableNameList.split("###");
		for(int tableNo=0;tableNo<newTables.size();tableNo++)
		{
			XWPFTable newTable=newTables.get(tableNo);
			XWPFTable oldTable=oldTables.get(tableNo);
			int numberOfHeaderRows=getNumberOfHeaderRows(tableNameListArray[tableNo]);
			//System.out.println("in createTableInCell tableNameListArray["+tableNo+"]"+tableNameListArray[tableNo]+" numberOfHeaderRows="+numberOfHeaderRows);
			int numberOfRows=newTable.getNumberOfRows();
			for (int rowCnt=numberOfHeaderRows;rowCnt<numberOfRows;rowCnt++)
			{
			  XWPFTableRow oldRow = oldTable.getRow(numberOfHeaderRows);
			  XWPFTableRow newRow = newTable.getRow(rowCnt);
			  List<XWPFTableCell> oldCells=oldRow.getTableCells();
			  List<XWPFTableCell> newCells=newRow.getTableCells();
			  for(int cellCnt=0;cellCnt<newCells.size();cellCnt++)
			  {
				XWPFTableCell newCell=newCells.get(cellCnt);
				XWPFTableCell oldCell=oldCells.get(cellCnt);
				String cellValue=newCell.getText();
				if(cellValue.contains("</T/") && cellValue.contains("/>"))
				 {
					 List<XWPFTable> oldCellTables = oldCell.getTables();
					 List<XWPFTable> newCellTables = newCell.getTables();
					 for(int cellTableNo=0;cellTableNo<newCellTables.size();cellTableNo++)
					 {
						XWPFTable oldCellTable = oldCellTables.get(cellTableNo);
						XWPFTable newCellTable = newCellTables.get(cellTableNo);
						addRowsInCellTable(cellValue,cellTableNo,newCellTable,oldCellTable);
				      }// end for(int cellTableNo=0;cellTableNo<cellTables.size();cellTableNo++)
				   }//end if(cellValue.containts("</T/") && cellValue.containts("/>"))
		  	    }// end for (XWPFTableCell cell : row.getTableCells())
	  		}//end for (int rowCnt=1;rowCnt<numberOfRows;rowCnt++)
		}//for(int tableNo=0;tableNo<cellTables.size();tableNo++)
	// System.out.println("end in createTableInCell add row in cell table  ");

		// System.out.println("start save word document");
		newDocument=saveWordFile(newFileNameStr,newDocument);
		// System.out.println("end save word document");

		InputStream newFis = new FileInputStream(newFileNameStr);
		newDocument = new XWPFDocument(newFis);

	 	newTables=newDocument.getTables();
	 //System.out.println("start in createTableInCell replace data in cell table  ");
		for(int tableNo=0;tableNo<newTables.size();tableNo++)
		{
			XWPFTable newTable=newTables.get(tableNo);
			int numberOfHeaderRows=getNumberOfHeaderRows(tableNameListArray[tableNo]);
			int numberOfRows=newTable.getNumberOfRows();
			for (int rowCnt=numberOfHeaderRows;rowCnt<numberOfRows;rowCnt++)
			{
			  XWPFTableRow newRow = newTable.getRow(rowCnt);
			  List<XWPFTableCell> newCells = newRow.getTableCells();
			  //for (XWPFTableCell cell : row.getTableCells())
			  for(int cellNo=0;cellNo<newCells.size();cellNo++)
			  {
				XWPFTableCell newCell=newCells.get(cellNo);
				String cellValue=newCell.getText();
				//System.out.println(" in createTableInCell cellValue="+cellValue);
				if(cellValue.contains("</T/") && cellValue.contains("/>"))
				{
					 List<XWPFTable> newCellTables = newCell.getTables();
					String tableNameStr[]=cellValue.split("</T/");
					for(int cellTableNo=0;cellTableNo<newCellTables.size();cellTableNo++)
					{
						newDocument=replaceCellTable(newDocument,cellValue,cellTableNo,newCell);
					 }//end if(cellValue.indexOf("</T/")!=-1)
				  }// end for(int cellTableNo=0;cellTableNo<cellTables.size();cellTableNo++)
				}//end for (XWPFTableCell cell : row.getTableCells())
			}// end for (int rowCnt=1;rowCnt<numberOfRows;rowCnt++)
		}//end for(int tableNo=0;tableNo<tables.size();tableNo++)
		//insertProcess("end createTableInCell");
		// System.out.println("start in createTableInCell replace data in cell table  ");

		// System.out.println("end createTableInCell in table");
	}
	catch(Exception e)
	{
		resStr=" error in createTableInCell function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument;
 }
 //end createTableInCell

//start addTableInCell
public static XWPFDocument addTableInCell(XWPFDocument oldDocument,XWPFDocument newDocument)
 {
	List<XWPFTable> oldTables_1=oldDocument.getTables();
	List<XWPFTable> newTables_1=newDocument.getTables();
	String tableNameListArray[]=tableNameList.split("###");
	try
	{
		try
		{
		 //System.out.println("start in addTableInCell replace data in cell table  "+newTables_1.size()+"==="+tableNameListArray.length);
			for(int tableNo_1=0;tableNo_1<newTables_1.size();tableNo_1++)
			{
				XWPFTable oldTable_1=oldTables_1.get(tableNo_1);
				XWPFTable newTable_1=newTables_1.get(tableNo_1);
				int numberOfHeaderRows_1=getNumberOfHeaderRows(tableNameListArray[tableNo_1]);
				for(int rowNo_1=numberOfHeaderRows_1;rowNo_1<newTable_1.getNumberOfRows();rowNo_1++)
				{
					XWPFTableRow oldRow_1 = oldTable_1.getRow(numberOfHeaderRows_1);
					XWPFTableRow newRow_1 = newTable_1.getRow(rowNo_1);
					List<XWPFTableCell> oldCells_1 = oldRow_1.getTableCells();
					List<XWPFTableCell> newCells_1 = newRow_1.getTableCells();
					for(int cellNo_1=0;cellNo_1<newCells_1.size();cellNo_1++)
					{
						XWPFTableCell oldCell_1=oldCells_1.get(cellNo_1);
						XWPFTableCell newCell_1=newCells_1.get(cellNo_1);
						List<XWPFTable> oldTables_2 = oldCell_1.getTables();
						List<XWPFTable> newTables_2 = newCell_1.getTables();
						String cellValue_1=newCell_1.getText();
						for(int tableNo_2=0;tableNo_2<newTables_2.size();tableNo_2++)
						{
							XWPFTable oldTable_2=oldTables_2.get(tableNo_2);
							XWPFTable newTable_2=newTables_2.get(tableNo_2);
							String tableNameArray[]=cellValue_1.split("</T/");
							int tableNo=tableNo_2+1;
							int numberOfHeaderRows_2=getNumberOfHeaderRows(tableNameArray[tableNo]);
							for(int rowNo_2=numberOfHeaderRows_2;rowNo_2<newTable_2.getNumberOfRows();rowNo_2++)
							{
								XWPFTableRow oldTableRow_2 = oldTable_2.getRow(numberOfHeaderRows_2);
								XWPFTableRow newTableRow_2 = newTable_2.getRow(rowNo_2);
								List<XWPFTableCell> oldTableCells_2 = oldTableRow_2.getTableCells();
								List<XWPFTableCell> newTableCells_2 = newTableRow_2.getTableCells();
								for(int cellNo_2=0;cellNo_2<newTableCells_2.size();cellNo_2++)
								{
									XWPFTableCell oldCell_2 = oldTableCells_2.get(cellNo_2);
									XWPFTableCell newCell_2 = newTableCells_2.get(cellNo_2);
									List<XWPFTable> oldTables_3 = oldCell_2.getTables();
									List<XWPFTable> newTables_3 = newCell_2.getTables();
									String cellValue_2=newCell_2.getText();
									if(cellValue_2!=null)
									{
										if(cellValue_2.contains("</T/") && cellValue_2.contains("/>"))
										{
											String tableArray_2[]=cellValue_2.split("</T/");
											for(int tableNo_3=0;tableNo_3<newTables_3.size();tableNo_3++)
											{
												XWPFTable oldTable_3=oldTables_3.get(tableNo_3);
												XWPFTable newTable_3=newTables_3.get(tableNo_3);
												addRowsInCellTable(cellValue_2,tableNo_3,newTable_3,oldTable_3);
											}//end for(int tableNo_3=0;tableNo_3<oldTables_3.size();tableNo_3++)
										}//end if(cellValue_2.contains("</T/") && cellValue_2.contains("/>"))
									}//end if(cellValue_2!=null)
								}// end for(int cellNo_2=0;cellNo_2<oldCells_2.size();cellNo_2++)
							}//end for(int rowNo_2=0;rowNo_2<newTable_2.getNumberOfRows();rowNo_2++)
						}//end for(int tableNo_2=0;tableNo_2<oldTables_2.size();tableNo_2++)
					}// end for(int cellNo_1=0;cellNo_1<oldCells_1.size();cellNo_1++)
				}//end for(int rowNo_1=0;rowNo_1<newTable_1.getNumberOfRows();rowNo_1++)
			}//end for(int tableNo_1=0;tableNo_1<oldTables_1.size();tableNo_1++)
		}
		catch(Exception e){ System.out.println("1 in addTableInCell "+e.toString());}

			// System.out.println("start save word document");
			newDocument=saveWordFile(newFileNameStr,newDocument);
			// System.out.println("end save word document");

			InputStream newFis = new FileInputStream(newFileNameStr);
			newDocument = new XWPFDocument(newFis);

		try
		{
			newTables_1=newDocument.getTables();
			for(int tableNo_1=0;tableNo_1<newTables_1.size();tableNo_1++) //acctype
			{
				XWPFTable newTable_1=newTables_1.get(tableNo_1);
				int numberOfHeaderRows_1=getNumberOfHeaderRows(tableNameListArray[tableNo_1]);
				for(int rowNo_1=numberOfHeaderRows_1;rowNo_1<newTable_1.getNumberOfRows();rowNo_1++)
				{
					XWPFTableRow newRow_1 = newTable_1.getRow(rowNo_1);
					List<XWPFTableCell> newCells_1 = newRow_1.getTableCells();
					for(int cellNo_1=0;cellNo_1<newCells_1.size();cellNo_1++)
					{
						XWPFTableCell newCell_1=newCells_1.get(cellNo_1);
						List<XWPFTable> newTables_2 = newCell_1.getTables();
						String cellValue_1=newCell_1.getText();
						for(int tableNo_2=0;tableNo_2<newTables_2.size();tableNo_2++) // accounts,summay
						{
							XWPFTable newTable_2=newTables_2.get(tableNo_2);
							String tableNameArray[]=cellValue_1.split("</T/");
							int tableNo=tableNo_2+1;
							int numberOfHeaderRows_2=getNumberOfHeaderRows(tableNameArray[tableNo]);
							for(int rowNo_2=numberOfHeaderRows_2;rowNo_2<newTable_2.getNumberOfRows();rowNo_2++)
							{
								XWPFTableRow newTableRow_2 = newTable_2.getRow(rowNo_2);
								List<XWPFTableCell> newTableCells_2 = newTableRow_2.getTableCells();
								for(int cellNo_2=0;cellNo_2<newTableCells_2.size();cellNo_2++)
								{
									XWPFTableCell newCell_2 = newTableCells_2.get(cellNo_2);
									List<XWPFTable> newTables_3 = newCell_2.getTables();
									String cellValue_2=newCell_2.getText();
									if(cellValue_2!=null)
									{
										if(cellValue_2.contains("</T/") && cellValue_2.contains("/>"))
										{
											String tableArray_2[]=cellValue_2.split("</T/");
											for(int tableNo_3=0;tableNo_3<newTables_3.size();tableNo_3++)
											{
												XWPFTable newTable_3=newTables_3.get(tableNo_3);
												newDocument=replaceCellTable(newDocument,cellValue_2,tableNo_3,newCell_2);
											}//end for(int tableNo_3=0;tableNo_3<oldTables_3.size();tableNo_3++)
										}//end if(cellValue_2.contains("</T/") && cellValue_2.contains("/>"))
									}//end if(cellValue_2!=null)
								}// end for(int cellNo_2=0;cellNo_2<oldCells_2.size();cellNo_2++)
							}//end for(int rowNo_2=0;rowNo_2<newTable_2.getNumberOfRows();rowNo_2++)
						}//end for(int tableNo_2=0;tableNo_2<oldTables_2.size();tableNo_2++)
					}// end for(int cellNo_1=0;cellNo_1<oldCells_1.size();cellNo_1++)
				}//end for(int rowNo_1=0;rowNo_1<newTable_1.getNumberOfRows();rowNo_1++)
			}//end for(int tableNo_1=0;tableNo_1<oldTables_1.size();tableNo_1++)
		}catch(Exception e){ System.out.println("2 in addTableInCell "+e.toString());}
		// System.out.println("end addTableInCell in table");
	}
	catch(Exception e)
	{
		resStr=" error in addTableInCell function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument;
 }
 //end addTableInCell

//start addRows
    public static XWPFDocument addRows(XWPFDocument oldDocument,XWPFDocument newDocument,int tableNo,int noOfRows,String cellValue)
    {
		//insertProcess("start addRows");
		try
		{
			List<XWPFTable> oldTables = oldDocument.getTables();
			XWPFTable oldTable = oldTables.get(tableNo);
			List<XWPFTable> tables = newDocument.getTables();
			XWPFTable newTable = tables.get(tableNo);
			//int tableRowCnt=table.getNumberOfRows();
			int tableRowCnt=oldTable.getNumberOfRows();
			tableRowCnt=tableRowCnt-1;
			//noOfRows=noOfRows*tableRowCnt;
			XWPFTableRow newTableRow = null;

			boolean repeat=isRepeatHeader(cellValue);
			int numberOfHeaderRows=getNumberOfHeaderRows(cellValue);
			String tableName=getTableName(cellValue);


			for(int noHeaderCnt=0;noHeaderCnt<numberOfHeaderRows;noHeaderCnt++)
			{
				newTableRow=newTable.getRow(noHeaderCnt);
				newTableRow.setRepeatHeader(repeat);
				noOfRows=noOfRows+1;
			}
			//System.out.println("in function addRows tableRowCnt="+tableRowCnt+" noOfRows="+noOfRows+" repeat="+repeat);
			String[] tableRows ={"1###"+tableRowCnt};
			tableNameRows.put(tableName,tableRows);
			insertProcess("in function addRows tableName="+tableName+" tableRowCnt="+tableRowCnt+" noOfRows="+noOfRows+" repeat="+repeat+"=tableRowCnt="+tableRowCnt);
			for(int rowNo=numberOfHeaderRows;rowNo<noOfRows;rowNo++)
			{
				for(int rowCnt=numberOfHeaderRows;rowCnt<=tableRowCnt;rowCnt++)
				{
					XWPFTableRow oldTableRow = oldTable.getRow(rowCnt);
					newTable.addRow(oldTableRow);
				}
			}
			//insertProcess("end addRows");
		}
		catch(Exception e)
		{
		  	resStr=" error in addRows function="+e.toString();
		  	System.out.println(resStr);
		  	insertProcess(resStr);
		}
        return newDocument ;
    }
//end addRows


// start addRowsInCellTable
public static  void addRowsInCellTable(String cellValue,int tableNo,XWPFTable newTable,XWPFTable oldTable)
{
		try
		{

			//System.out.println(" in addRowsInCellTable cellValue="+cellValue+" tableNo="+tableNo);
			String tableNameStr[]=cellValue.split("</T/");
			String tableNameStr_1[]=tableNameStr[tableNo+1].split("/>");;
			String tableNameArray[]=tableNameStr_1[0].split("&");
			String tableName=getTableName(tableNameArray[0]);
			//System.out.println(" in addRowsInCellTable tableName="+tableName);
			String parameterStr="X";
			try
			{
				parameterStr=tableNameStr_1[0];
			}catch(Exception e1){parameterStr="";}
			String tableTag=tableName;//cellValue.substring(cellValue.indexOf("</T/"));
			//System.out.println(" in addRowsInCellTable parameterStr="+parameterStr);

			int noOfRows=0;
			String tagId=tableName;
			String tagType="T";
			String queryString=getQuery(tagType,tagId,parameterStr,paraNameValue,cn);
			insertProcess("in addRowsInCellTable tableName="+tableName+" queryString="+queryString);
			String queryStringCnt="select count(1) cnt from ("+queryString+")";
			PreparedStatement queryStringCntPs=cn.prepareStatement(queryStringCnt);
			ResultSet queryStringCntRs=queryStringCntPs.executeQuery();
			if(queryStringCntRs.next())
			{
				noOfRows=queryStringCntRs.getInt(1)-1;
			}// end if(queryStringCntRs.next())
			queryStringCntPs.close();
			queryStringCntRs.close();
			boolean repeat=isRepeatHeader(cellValue);
			int numberOfHeaderRows=getNumberOfHeaderRows(tableNameArray[0]);
			int tableRowCnt=oldTable.getNumberOfRows();
			tableRowCnt=tableRowCnt-1;

			String[] tableRows ={"1###"+tableRowCnt};
			tableNameRows.put(tableName,tableRows);

			XWPFTableRow newTableRow = null;
			for(int noHeaderCnt=0;noHeaderCnt<numberOfHeaderRows;noHeaderCnt++)
			{
				newTableRow=newTable.getRow(noHeaderCnt);
				newTableRow.setRepeatHeader(repeat);
				noOfRows=noOfRows+1;
			}

			//System.out.println(" in addRowsInCellTable tableName "+tableName+" noOfRows="+noOfRows+" numberOfHeaderRows="+numberOfHeaderRows+" tableRowCnt="+tableRowCnt+" queryStringCnt "+queryStringCnt);
			for(int rowNo=numberOfHeaderRows;rowNo<noOfRows;rowNo++)
			{
				//int cellRowCnt=numberOfHeaderRows;
				for(int cellRowCnt=numberOfHeaderRows;cellRowCnt<=tableRowCnt;cellRowCnt++)
				{
					XWPFTableRow oldTableRow = oldTable.getRow(cellRowCnt);
					newTable.addRow(oldTableRow);
				}//end for(int cellRowCnt=1;cellRowCnt<=tableRowCnt;cellRowCnt++)
			}// end for(int rowNo=0;rowNo<rowCount;rowNo++)
		}
		catch(Exception e)
		{
			resStr=" error in addRowsInCellTable function "+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
	}
// end addRowsInCellTable

// start replaceCellTable
public static  XWPFDocument replaceCellTable(XWPFDocument newDocument,String cellValue,int tableNo,XWPFTableCell newCell)
{
	try
	{

		 List<XWPFTable> newCellTables = newCell.getTables();
		//System.out.println(" in replaceCellTable cellTables.size()="+cellTables.size());
		String tableNameStr[]=cellValue.split("</T/");
		for(int cellTableNo=0;cellTableNo<newCellTables.size();cellTableNo++)
		{
			String tableNameStr_1[]=tableNameStr[cellTableNo+1].split("/>");;
			String tableNameArray[]=tableNameStr_1[0].split("&");
			String tableName=getTableName(tableNameStr_1[0]);
			String parameterStr="X";
			try
			{
				parameterStr=cellValue;
			}catch(Exception e1){}
			boolean repeat=isRepeatHeader(tableNameStr_1[0]);
			int numberOfHeaderRows =getNumberOfHeaderRows(tableNameStr_1[0]);
			insertProcess("in replaceCellTable tableName="+tableName);
			String tagId=tableName;
			String tagType="T";
			String queryString=getQuery(tagType,tagId,parameterStr,paraNameValue,cn);
			insertProcess("in replaceCellTable tableName="+tableName+" queryString="+queryString);
			//System.out.println(" in replaceCellTable numberOfHeaderRows="+numberOfHeaderRows+" tableName="+tableName+" tableNameStr_1[0]="+tableNameStr_1[0]+" queryString="+queryString);
			PreparedStatement queryStringPs=cn.prepareStatement(queryString);
			//System.out.println(" in replaceCellTable queryString="+queryString);
			ResultSet queryStringRs=queryStringPs.executeQuery();
			ResultSetMetaData rsmd= queryStringRs.getMetaData();
			int noOfColumns=rsmd.getColumnCount();
			int recordNo=numberOfHeaderRows;
			boolean recordExist=false;
			XWPFTable newCellTable = newCellTables.get(cellTableNo);
			String value=getKeysFromValue(tableName,tableNameRows);
			String[] valueArray=value.split("###");
			int rowCount=Integer.parseInt(valueArray[1]);
			rowCount=(rowCount==0) ? 1 : rowCount;
			//System.out.println(" in replaceCellTable numberOfHeaderRows="+numberOfHeaderRows+" tableName="+tableName+" rowCount="+rowCount+" value="+value);
			while(queryStringRs.next())
			{
				for(int rno=0;rno<rowCount;rno++)
				{
					String tagIdStr="";
					String tagValue="";
					for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
					{
						String columnName=rsmd.getColumnName(columnCnt);
						tagIdStr="~"+tableName+"."+columnName+"~";
						tagValue=queryStringRs.getString(columnName);
						try
						{
							if(tagValue==null)
							{
								tagValue="";
							}
						}
						catch(Exception e)
						{
							tagValue="";
						}
						//System.out.println(" in replaceCellTable numberOfHeaderRows="+numberOfHeaderRows+" tableNo="+tableNo+" recordNo="+recordNo+" tagIdStr="+tagIdStr+" tagValue="+tagValue);
						//insertProcess("in replaceCellTable numberOfHeaderRows="+numberOfHeaderRows+" tableNo="+tableNo+" recordNo="+recordNo+" tagIdStr="+tagIdStr+" tagValue="+tagValue);
						newDocument=replaceTableData(newDocument,newCellTable,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
						tagIdStr="~"+columnName+"~";
						newDocument=replaceTableData(newDocument,newCellTable,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
					}
					tagIdStr="~"+"rno.";
					tagValue=recordNo+"";
					newDocument=replaceTableData(newDocument,newCellTable,recordNo+rno,tagIdStr,tagValue,numberOfHeaderRows,tableName);
					recordNo=recordNo+rowCount;
				}
				recordExist=true;
			}//end while(queryStringRs.next())
			if(!recordExist)
			{
				newDocument=nullValueAssign(newDocument,newCellTable,tableName,recordNo,numberOfHeaderRows,rsmd);
			}
			queryStringPs.close();
			queryStringRs.close();
		}//end for(int cellTableNo=0;cellTableNo<newCellTables.size();cellTableNo++)

	}
	catch(Exception e)
	{

		resStr="error in replaceCellTable function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);

	}
	return newDocument;
  }
//end replaceCellTable

//start replaceTableData
public static XWPFDocument replaceTableData(XWPFDocument newDocument,XWPFTable table,int rowNo,String findText,String replaceText,int numberOfHeaderRows,String tableName)
{
	int rowCnt=0;
	int numberOfRows=0;
	try
	{
		//insertProcess("start replaceTableData");
		//List<XWPFTable> tables = newDocument.getTables();
		//for(int tableCnt=0;tableCnt<tables.size();tableCnt++)
		{
			//XWPFTable table = tables.get(tableNo);
			List<XWPFTableRow> rows = table.getRows();
			if(rowNo==-1)
			{
				rowCnt=numberOfHeaderRows;
				numberOfRows=rows.size()-1;
			}
			else
			{
				rowCnt=rowNo;
				numberOfRows=rowNo;;
			}

			for (;rowCnt<=numberOfRows;rowCnt++)
			{
			  XWPFTableRow row = table.getRow(rowCnt);
			  for (XWPFTableCell cell : row.getTableCells())
			  {
				  String cellValue=cell.getText();
				  String cellValueLwCase=cellValue.toLowerCase();

				  if(cellValue!=null &&  findText!=null && findText.equalsIgnoreCase("~rno.") && cellValueLwCase.indexOf("~rno.")==0)
				  {
					String rnoArray[]=cellValue.split("~rno.");
					String rnoIdStr=rnoArray[1];
					//System.out.println(" rnoIdStr "+rnoIdStr);
					String rnoArray_1[]=rnoIdStr.split("~");
					rnoIdStr=rnoArray_1[0];
					rnoIdStr=rnoIdStr.replaceAll("(?i)/noreset","");
					rnoIdStr=rnoIdStr.replaceAll("(?i)/reset","");
					String value=getKeysFromValue(rnoIdStr,rnoMap);
					int srno=0;
					if(value=="" || value==null)
					{
						srno=1;
					}
					else
					{
						srno=Integer.parseInt(value);
					}
					findText=cellValue;
					if(cellValue.indexOf("noreset")!=-1)
					{
						replaceText=srno+".";
						srno=srno+1;
						String[] valueArray={srno+""};
						rnoMap.put(rnoIdStr,valueArray);
						//findText=findText.replaceAll("~","");
						//findText="~"+findText+"/noreset~";
					}
					else if(cellValue.indexOf("reset")!=-1)
					{
						//findText=findText.replaceAll("~","");
						//findText="~"+findText+"/reset~";
						try
						{
							int srnorest=Integer.parseInt(replaceText);
							srnorest++;
							replaceText=srnorest+"";
							replaceText=replaceText+".";
						}catch(Exception e){}
					}
					else
					{
						replaceText=srno+".";
						srno=srno+1;
						String[] valueArray={srno+""};
						rnoMap.put(tableName,valueArray);
					}
				  }

				  List<XWPFParagraph> paragraphs= cell.getParagraphs();
				  for(int paraCnt=0;paraCnt<paragraphs.size();paraCnt++)
				  {
					  XWPFParagraph paragraph= cell.getParagraphs().get(paraCnt);
					  List<XWPFRun> runs = paragraph.getRuns();
					  String word="";
					  XWPFRun run =null;
					  for (int r=0; r<runs.size();r++)
					  {
						run =runs.get(r);
						String runValue=run.getText(0);
						word=word+runValue;
					  }// end for (int r=0; r<runs.size();r++)
					  insertProcess("in replaceTableData rowCnt="+rowCnt+" word="+word+" findText=="+findText+" replaceText="+replaceText);
					  //System.out.println(" in replaceTableData="+rowCnt+" word="+word+" findText=="+findText+" replaceText="+replaceText);
					  String wordLCase=word.toLowerCase();
					  String findTextLCase=findText.toLowerCase();
					  if(wordLCase.contains(findTextLCase))
					  {
							//System.out.println("in replaceTableData cellValue="+cellValue+" findText=="+findText+" replaceText="+replaceText);
							for (int r=0; r<runs.size();r++)
							{
								run =runs.get(r);
								String runValue=run.getText(0);
								run.setText("",0);
							}// end for (int r=0; r<runs.size();r++)
							run =runs.get(0);
							//run.setText(replaceWith,0);
							word=valueReplaceInQuery("",paraNameValue,word);
							//System.out.println("in replaceTableData cellValue="+cellValue+" findText=="+findText+" replaceText="+replaceText);
							try
							{
								word=word.replaceAll("(?i)"+findText,replaceText);
							}catch(Exception e2){}
							try
							{
								if(replaceText!=null)
								{
									run.setText(word,0);
								}
							}catch(Exception e2){}
					  }// end if(word.contains(findText))
				   }// for(int paraCnt=0;paraCnt<paragraphs.size();paraCnt++)
			   }// end for (XWPFTableCell cell : row.getTableCells())
			}// end for (;rowCnt<=numberOfRows;rowCnt++)
		}
		//insertProcess("end replaceTableData");
	}
	catch(Exception e)
	{
		resStr=" error in replaceTableData function table.getRows()"+table.getRows().size()+" rowCnt="+rowCnt+" numberOfRows="+numberOfRows+" findText="+findText+" replaceText="+replaceText+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	return newDocument;
 }
// end replaceTableData

//start nullValueAssign
public static XWPFDocument nullValueAssign(XWPFDocument newDocument,XWPFTable table,String tableName,int recordNo,int numberOfHeaderRows,ResultSetMetaData rsmd)
{
	try
	{
		int noOfColumns=rsmd.getColumnCount();
		for(int columnCnt=1;columnCnt<=noOfColumns;columnCnt++)
		{
			String columnName=rsmd.getColumnName(columnCnt);
			String tagIdStr="~"+tableName+"."+columnName+"~";
			String tagValue="";
			newDocument=replaceTableData(newDocument,table,recordNo,tagIdStr,tagValue,numberOfHeaderRows,tableName);
			tagIdStr="~"+columnName+"~";
			newDocument=replaceTableData(newDocument,table,recordNo,tagIdStr,tagValue,numberOfHeaderRows,tableName);
			tagIdStr="~"+"rno.";
			newDocument=replaceTableData(newDocument,table,recordNo,tagIdStr,tagValue,numberOfHeaderRows,tableName);
		}
	}
	catch(Exception e)
	{
		resStr="error in getNumberOfGroups function="+e.toString();
		System.out.println(resStr);
		insertProcess(resStr);
	}
	//System.out.println(tableTagString+"==="+numberOfHeaderRows);
	return newDocument;
}
//end nullValueAssign

//start getQuery
	public static String getQuery(String tagType,String tagId,String parameterStr,Map<String, String[]> keyValueList,Connection cn)
	{
		//insertProcess("start getQuery");
		String queryString="";
		try
		{
			String reporttaghdrQry="select rth_tagid,nvl(trim(rth_procfunc),'X') rth_procfunc, ";
			reporttaghdrQry=reporttaghdrQry+" nvl(rth_query1,' ')||nvl(rth_query2,' ') ||nvl(rth_query3,' ') rth_query123 ";
			reporttaghdrQry=reporttaghdrQry+" from reporttaghdr";
			reporttaghdrQry=reporttaghdrQry+" where rth_tagtype='"+tagType+"' and rth_tagid='"+tagId+"'";
			reporttaghdrQry=setDblinkOrUser(reporttaghdrQry,cn);
			insertProcess(" in getQuery reporttaghdrQry="+reporttaghdrQry);
			PreparedStatement reporttaghdrQryPs=cn.prepareStatement(reporttaghdrQry);
			ResultSet	reporttaghdrQryRs=reporttaghdrQryPs.executeQuery();
			if(reporttaghdrQryRs.next())
			{
				String rth_tagid=reporttaghdrQryRs.getString(1);
				String rth_procfunc=reporttaghdrQryRs.getString(2);
				String rth_query123=reporttaghdrQryRs.getString(3);
				insertProcess(" in getQuery rth_tagid="+rth_tagid);
				insertProcess(" in getQuery rth_procfunc="+rth_procfunc);
				insertProcess(" in getQuery rth_query123="+rth_query123);
				if(!rth_procfunc.equalsIgnoreCase("X"))
				{
					CallableStatement callableStatement = null;
					rth_procfunc=setDblinkOrUser(rth_procfunc,cn);
					rth_procfunc=valueReplaceInQuery(parameterStr,keyValueList,rth_procfunc);
					callableStatement= cn.prepareCall("{call "+rth_procfunc+"}");
					callableStatement.execute();
					callableStatement.close();
				}// end if(!rth_procfunc.equalsIgnoreCase("X"))
				queryString=valueReplaceInQuery(parameterStr,keyValueList,rth_query123);
				queryString=setDblinkOrUser(queryString,cn);
				insertProcess(" in getQuery rth_tagid="+rth_tagid+" queryString="+queryString);
			}
			//insertProcess("end getQuery");
		}
		catch(Exception e)
		{
			resStr="error in getQuery function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return queryString;
	}

// end getQuery

// start set dblink or user in query
	public static String  setDblinkOrUser(String queryString,Connection conn)
	{
		dbd_user="";
		dbd_dblink="";
		String qrybddef_tablename="";
		String tableOfFunction="";
		try
		{
			String queryString_1=queryString.toUpperCase();
			queryString_1=queryString_1.replaceAll("'","''");
			String qurybuilddefhdrQry="select qrybddef_tablecode, ";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" decode(dbd_user,null,'`',dbd_user||'.') dbd_user,";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" decode(dbd_dblink,null,'`','@'||dbd_dblink) dbd_dblink,";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" 'T' tableOfFunction";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" from qurybuilddefhdr,dbdrivers ";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" where dbd_driverid=qrybddef_dbdriver ";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" and qrybddef_tabletype='T' ";
//			qurybuilddefhdrQry=qurybuilddefhdrQry+" and instr('"+queryString_1+"',upper(qrybddef_tablename))!=0";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" and instr('"+queryString_1+"','#'||upper(qrybddef_tablecode)||'#')!=0";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" union ";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" select sf_funcname qrybddef_tablename,";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" decode(sf_user,null,'`',sf_user||'.') dbd_user,";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" decode(sf_dbdriver,null,'`','@'||sf_dbdriver) dbd_dblink,";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" 'F' tableOfFunction";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" from std_funct ";
//			qurybuilddefhdrQry=qurybuilddefhdrQry+" where instr('"+queryString_1+"',upper(' '||sf_funcname)||'(')!=0";
			qurybuilddefhdrQry=qurybuilddefhdrQry+" where instr('"+queryString_1+"',upper('#'||sf_funcname)||'#')!=0";
			//System.out.println("in setDblinkOrUser qurybuilddefhdrQry ="+qurybuilddefhdrQry);
			PreparedStatement qurybuilddefhdrPs=conn.prepareStatement(qurybuilddefhdrQry);
			ResultSet qurybuilddefhdrRs=qurybuilddefhdrPs.executeQuery();
			while(qurybuilddefhdrRs.next())
			{
				qrybddef_tablename=qurybuilddefhdrRs.getString(1);
				dbd_user=qurybuilddefhdrRs.getString(2);
				dbd_dblink=qurybuilddefhdrRs.getString(3);
				tableOfFunction=qurybuilddefhdrRs.getString(4);
				String dbduser="";
				String dbddblink="";
				//System.out.println("in setDblinkOrUser qrybddef_tablename ="+qrybddef_tablename+" tableOfFunction="+tableOfFunction);
				//System.out.println("in dbd_user qrybddef_tablename ="+dbd_user+" dbd_dblink="+dbd_dblink);
				if(!dbd_user.equalsIgnoreCase("`"))
				{
					/*if(tableOfFunction.equalsIgnoreCase("T"))
					{
						queryString=replaceInQuery(queryString,qrybddef_tablename,dbd_user+qrybddef_tablename);
					}
					else if(tableOfFunction.equalsIgnoreCase("F"))
					{
						//queryString=replaceInQuery(queryString,qrybddef_tablename+"(",dbd_user+qrybddef_tablename+"(");
						//System.out.println("in setDblinkOrUser before user ="+queryString);
						queryString=queryString.replaceAll("(?i) "+qrybddef_tablename,dbd_user+qrybddef_tablename);
						//System.out.println("in setDblinkOrUser after user ="+queryString);
					}*/
					dbduser=dbd_user;
				}
				if(!dbd_dblink.equalsIgnoreCase("`"))
				{
					/*if(tableOfFunction.equalsIgnoreCase("T"))
					{
						queryString=replaceInQuery(queryString,qrybddef_tablename,qrybddef_tablename+dbd_dblink);
					}
					else if(tableOfFunction.equalsIgnoreCase("F"))
					{
						//queryString=replaceInQuery(queryString,qrybddef_tablename+"(",qrybddef_tablename+dbd_dblink+"(");
						//System.out.println("in setDblinkOrUser before dblink ="+queryString);
						queryString=queryString.replaceAll("(?i)"+qrybddef_tablename,qrybddef_tablename+dbd_dblink);
						//System.out.println("in setDblinkOrUser after dblink ="+queryString);
					}*/
					dbddblink=dbd_dblink;
				}
				queryString=queryString.replaceAll("(?i)#"+qrybddef_tablename+"#",dbduser+qrybddef_tablename+dbddblink);
				//System.out.println("in setDblinkOrUser queryString ="+queryString);
			  }//end while(qurybuilddefhdrRs.next())
			  qurybuilddefhdrRs.close();
			  qurybuilddefhdrPs.close();
			  //insertProcess(" in setDblinkOrUser after assign dblink to query queryString ="+queryString);
		}
		catch(Exception e)
		{
			resStr="error in setDblinkOrUser queryString "+queryString+" function="+e.toString();
			//System.out.println(resStr);
			insertProcess(resStr);
		}
		//System.out.println("in setDblinkOrUser queryString ="+queryString);
		return queryString;
	}
// end set dblink or user in query

//start replaceInQuery
	public static String replaceInQuery(String queryString,String parameterName,String parameterValue)
	{
		try
		{
		  queryString=queryString.replaceAll(" ","`");
		  String searchStr="`',/=+-*";
		  for(int searchCnt=0;searchCnt<searchStr.length();searchCnt++)
		  {
			parameterName=parameterName+searchStr.charAt(searchCnt);
			parameterValue=parameterValue+searchStr.charAt(searchCnt);
			//parameterValue=parameterValue.trim();
			queryString=queryString.replaceAll("(?i)"+parameterName,parameterValue);
		  }
		  queryString=queryString.replaceAll("`"," ");
		  //insertProcess(" in replaceInQuery queryString  "+queryString);
	    }
		catch(Exception e)
		{
			resStr="error in replaceInQuery queryString "+queryString+" function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		//System.out.println("in setDblinkOrUser queryString ="+queryString);
		return queryString;
	}

//start valueReplaceInQuery
	public static String valueReplaceInQuery(String parameter,Map<String, String[]> map,String queryString)
	{
		//insertProcess("start valueReplaceInQuery");
		String parameterArray[]=parameter.split("&");
		try
		{
			for(int paraCnt=1;paraCnt<parameterArray.length;paraCnt++)
			{
				String parameterStr=parameterArray[paraCnt];
				//insertProcess("in valueReplaceInQuery parameterStr="+parameterStr);
				if(parameterStr.indexOf("=")!=-1)
				{
					String parameters[]=parameterStr.split("=");
					String parameterName=parameters[0];
					String parameterValue=" ";
					try
					{
						parameterValue=parameters[1];
					}catch(Exception e){parameterValue=" ";}
					if(parameterValue==null)
					{
						parameterValue=" ";
					}

					String parameterValueArray[]=parameterValue.split("</T/");
					parameterValue=parameterValueArray[0].replaceAll("/>","");
					if(parameterValue.indexOf("~")==-1)
					{
						parameterName=parameterName.trim();
						queryString=queryString.replaceAll("(?i):"+parameterName,parameterValue.trim());
						//queryString=replaceInQuery(queryString,":"+parameterName,parameterValue);
					}
					//System.out.println("0 valueReplaceInQuery parameterName="+parameterName+" parameterValue="+parameterValue);
					//System.out.println("in valueReplaceInQuery parameterName="+parameterName+" parameterValue="+parameterValue);
					//queryString_1=queryString_1.replaceAll("(?i):"+parameterName,parameterValue.trim());
					if(parameterValue.indexOf("~")!=-1)
					{
						parameterName=parameterName.replaceAll("~","");
						Set set = map.entrySet();
						Iterator it = set.iterator();
						while (it.hasNext())
						{
							Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
							//String parameterName_1=parameterName = entry.getKey();
							if(parameterName.equalsIgnoreCase(entry.getKey()))
							{
								String[] parameterValues = entry.getValue();
								parameterValue = parameterValues[0];
								//parameterValue=getKeysFromValue(parameterName,map);
								if(parameterValue==null)
								{
									parameterValue=" ";
								}
								queryString=queryString.replaceAll("(?i):"+parameterName,parameterValue.trim());
								//queryString=replaceInQuery(queryString,":"+parameterName,parameterValue);
							}
						}
					}
					//System.out.println("1 in valueReplaceInQuery queryString="+queryString);
				}// end if(parameter.indexOf("=")!=-1)
			}// end for(int paraCnt=0;paraCnt<parameterArray.length;paraCnt++)
			//System.out.println("1 valueReplaceInQuery queryString="+queryString);
			//insertProcess("end getKeysFromValue");
		}
		catch(Exception e)
		{
			resStr="error in valueReplaceInQuery function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		try
		{
			Set set = map.entrySet();
			Iterator it = set.iterator();
			while (it.hasNext())
			{
				Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
				String parameterName=entry.getKey();
				String parameterValue=getKeysFromValue(parameterName,map);
				if(parameterValue==null)
				{
					parameterValue=" ";
				}
				queryString=queryString.replaceAll(parameterName,parameterValue.trim());
				parameterName=parameterName.replaceAll("~","");
				queryString=queryString.replaceAll("(?i):"+parameterName,parameterValue.trim());
				//queryString=replaceInQuery(queryString,":"+parameterName,parameterValue);
			    //System.out.println(" parameterName="+parameterName+" parameterValue="+parameterValue+" queryString="+queryString);
			}
		}
		catch(Exception e)
		{
			resStr="error in valueReplaceInQuery function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		//System.out.println(" valueReplaceInQuery queryString="+queryString);
		//insertProcess("end valueReplaceInQuery");
		return queryString;

	}
//end valueReplaceInQuery

// start removeParagraphs
	public static  XWPFDocument removeParagraphs(XWPFDocument newDocument)
	{
		//insertProcess("start removeParagraphs");
		try
		{
			//for (IBodyElement bodyElements: newDocument.getBodyElements())
			{
				for (XWPFParagraph paragraph: newDocument.getParagraphs())
				{
					newDocument=removeParagraphText(newDocument,paragraph);
				}//end for (XWPFParagraph paragraph: newDocument.getParagraphs())
				for (XWPFTable table : newDocument.getTables())
				{
					for (XWPFTableRow row : table.getRows())
					{
						for (XWPFTableCell cell : row.getTableCells())
						{
							List<XWPFParagraph> paragraphs=cell.getParagraphs();;
							int numberOfparagraphs=paragraphs.size();
							//for (XWPFParagraph paragraph: cell.getParagraphs())
							for (int parano=0;parano<numberOfparagraphs;parano++)
							{
								XWPFParagraph paragraph=paragraphs.get(parano);
								String paraText=paragraph.getText();
								if(paraText.contains("</T/") && paraText.contains("/>"))
								{
									cell.removeParagraph(parano);
									numberOfparagraphs--;
									parano--;
								}
							}//end for (int parano=0;parano<numberOfparagraphs;parano++)
							for (XWPFTable cellTable : cell.getTables())
							{
								for (XWPFTableRow cellTableRow : cellTable.getRows())
								{
									for (XWPFTableCell cellTableCell : cellTableRow.getTableCells())
									{
										paragraphs=cellTableCell.getParagraphs();
										numberOfparagraphs=paragraphs.size();
										//for (XWPFParagraph paragraph: cell.getParagraphs())
										for (int parano=0;parano<numberOfparagraphs;parano++)
										{
											XWPFParagraph paragraph=paragraphs.get(parano);
											String paraText=paragraph.getText();
											if(paraText.contains("</T/") && paraText.contains("/>"))
											{
												cellTableCell.removeParagraph(parano);
												numberOfparagraphs--;
												parano--;
											}
										}//end for (int parano=0;parano<numberOfparagraphs;parano++)
									}//end for (XWPFTableCell cellTableCell : cellTableRow.getTableCells())
								}//end for (XWPFTableRow cellTableRow : cellTable.getRows())
							}//end for (XWPFTable cellTable : cell.getCellTables())
						}// end for (XWPFTableCell cell : row.getTableCells())
					}//end for (XWPFTableRow row : table.getRows())
				}//end for (XWPFTable table : newDocument.getTables())
			}
			//insertProcess("end removeParagraphs");
		}
		catch(Exception e)
		{
			resStr="error in removeParagraphs function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return newDocument;
	}
// end removeParagraphs


//start addTableElements
public static XWPFDocument addTableElements(XWPFDocument newDocument,XWPFDocument oldDocument,String tableName)
{
	try
	{
		//insertProcess("start addTableElements");
		int oldTableCnt=0;
		int oldParaCnt=0;
		String startAdd="N";
		String startTag="</T/"+tableName;
		String endTag="</T/"+tableName+":close/>";
		List<XWPFParagraph> oldParagraphs=oldDocument.getParagraphs();
		List<XWPFTable> oldTables=oldDocument.getTables();
		List<IBodyElement> bodyElements=oldDocument.getBodyElements();
		for(int cnt=0;cnt<bodyElements.size();cnt++)
		{
			IBodyElement bodyElement=bodyElements.get(cnt);
			String elementType=bodyElement.getElementType().toString();
			//System.out.println("bodyElement.getElementType()="+bodyElement.getElementType());
			insertProcess("in addBodyElements cnt="+cnt+" elementType="+elementType);
			if(elementType.equalsIgnoreCase("PARAGRAPH"))
			{
				XWPFParagraph paragraph=oldParagraphs.get(oldParaCnt);
				String paraText=paragraph.getText();
				if(paraText.contains(startTag) && paraText.contains("/>"))
				{
					startAdd="Y";
				}
				if(startAdd.equalsIgnoreCase("Y"))
				{
					newDocument=addOldParagraphs(newDocument,oldDocument,oldParaCnt,oldParagraphs);
				}
				oldParaCnt++;
			}
			if(elementType.equalsIgnoreCase("TABLE"))
			{
				if(startAdd.equalsIgnoreCase("Y"))
				{
					List<XWPFTable> newTables=newDocument.getTables();
					int tableNo=newTables.size();
					newDocument=addOldTables(newDocument,oldDocument,oldTableCnt,tableNo,oldTables);
				}
				oldTableCnt++;
			}
		}
		// System.out.println("start save word document");
		newDocument=saveWordFile(newFileNameStr,newDocument);
		// System.out.println("end save word document");

		InputStream newFis = new FileInputStream(newFileNameStr);
		newDocument = new XWPFDocument(newFis);

		//insertProcess("end addTableElements");
	}
	catch(Exception e)
	{
		resStr=" error in addTableElements function="+e.toString();
		System.out.println(resStr);
		insertProcess("resStr");
	}
	return newDocument ;
}
// end addTableElements


// start setRepeatHeader
public static XWPFDocument setRepeatTableHeader(XWPFDocument newDocument)
{
	try
	{
			List<XWPFTable> newTables = newDocument.getTables();
			String tableNameListArray[]=tableNameList.split("###");
			for(int tableNo=0;tableNo<newTables.size();tableNo++)
			{
				XWPFTable newTable=newTables.get(tableNo);
				int numberOfHeaderRows=getNumberOfHeaderRows(tableNameListArray[tableNo]);
				if(numberOfHeaderRows==0)
				{
					boolean repeat=isRepeatHeader(tableNameListArray[tableNo]);
					for(int rowNo=numberOfHeaderRows;rowNo<newTable.getNumberOfRows();rowNo++)
					{
						XWPFTableRow newRow = newTable.getRow(rowNo);
						newRow.setRepeatHeader(repeat);
					}
				}
			}
	}
	catch(Exception e)
	{
		resStr=" error in setRepeatHeader function="+e.toString();
		System.out.println(resStr);
		insertProcess("resStr");
	}
	return newDocument ;
}
//end setRepeatHeader

// start setPageHeaderFooter
	public static XWPFDocument setPageHeaderFooter(XWPFDocument newDocument,Map<String, String[]> map)
	{
		try
		{
			XWPFHeaderFooterPolicy policy = newDocument.getHeaderFooterPolicy();
			try
			{
				// System.out.println(" in setPageHeaderFooter start header setting");
				XWPFHeader header = policy.getDefaultHeader();
				List<XWPFTable> headertables = header.getTables();//.toArray(new XWPFParagraph[0]);
				for(int i=0;i<headertables.size();i++)
				{
					XWPFTable table = headertables.get(i);
					for (XWPFTableRow row : table.getRows())
					{
						Set set = map.entrySet();
						Iterator it = set.iterator();
						while (it.hasNext())
						{
							Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
							String findText=entry.getKey();
							String replaceText=getKeysFromValue(findText,map);
							for (XWPFTableCell cell : row.getTableCells())
							{
								String cellValue=cell.getText();
								//System.out.println(" in setPageHeaderFooter cellValue "+cellValue+" findText="+findText+" replaceText="+replaceText);
								if(cellValue.contains(findText))
								{
									newDocument=replaceTableData(newDocument,table,-1,findText,replaceText,0,"header");
									newDocument=replaceTableData(newDocument,table,-1,"</D/","",0,"header");
									newDocument=replaceTableData(newDocument,table,-1,"/>","",0,"header");
								}//end if(cellValue.contains(findText))
							}//end for (XWPFTableCell cell : row.getTableCells())
						}//end while (it.hasNext())
					}//end for (XWPFTableRow row : table.getRows())
				}//end for(int i=0;i<headertables.size();i++)
				// System.out.println(" in setPageHeaderFooter end header setting");

				// System.out.println(" in setPageHeaderFooter start footer setting");
				XWPFFooter footer = policy.getDefaultFooter();
				List<XWPFTable> footertables = footer.getTables();//.toArray(new XWPFParagraph[0]);
				for(int i=0;i<footertables.size();i++)
				{
					XWPFTable table = footertables.get(i);
					for (XWPFTableRow row : table.getRows())
					{
						Set set = map.entrySet();
						Iterator it = set.iterator();
						while (it.hasNext())
						{
							Map.Entry<String, String[]> entry = (Map.Entry<String, String[]>) it.next();
							String findText=entry.getKey();
							String replaceText=getKeysFromValue(findText,map);
							for (XWPFTableCell cell : row.getTableCells())
							{
								String cellValue=cell.getText();
								//System.out.println(" in setPageHeaderFooter cellValue "+cellValue+" findText="+findText+" replaceText="+replaceText);
								if(cellValue.contains(findText))
								{
									newDocument=replaceTableData(newDocument,table,-1,findText,replaceText,0,"footer");
									newDocument=replaceTableData(newDocument,table,-1,"</D/","",0,"footer");
									newDocument=replaceTableData(newDocument,table,-1,"/>","",0,"footer");
								}//end if(cellValue.contains(findText))
							}//end for (XWPFTableCell cell : row.getTableCells())
						}//end while (it.hasNext())
					}//end for (XWPFTableRow row : table.getRows())
				}//end for(int i=0;i<footertables.size();i++)
				// System.out.println(" in setPageHeaderFooter end footer setting");
			}catch(Exception e){}

		}
		catch(Exception e)
		{
			resStr="error in setPageHeaderFooter function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return newDocument;
	}
// end setPageHeaderFooter

// start removeParagraphText
	public static  XWPFDocument removeParagraphText(XWPFDocument newDocument,XWPFParagraph paragraph)
	{
		//insertProcess("star removeParagraphText");
		try
		{
			int dataTagCnt=0;
			String paraText=paragraph.getText();
			if(paraText!=null)
			{
				String paraTextUCase=paraText.toUpperCase();
				//System.out.println(" paraText "+paraText);

				if(paraTextUCase.contains("</D/") && paraTextUCase.contains("/>"))
				{
					//newDocument.removeBodyElement(paraNo);
					insertProcess("in removeParagraphText="+paraText);
					dataTagCnt=1;
				}
				if(paraTextUCase.contains("</T/") && paraTextUCase.contains("/>"))
				{
					//newDocument.removeBodyElement(paraNo);
					insertProcess("in removeParagraphText="+paraText);
					dataTagCnt=1;
				}
				if(paraTextUCase.contains("</T/") && paraTextUCase.contains("/>"))
				{
					//newDocument.removeBodyElement(paraNo);
					insertProcess("in removeParagraphText="+paraText);
					dataTagCnt=1;
				}
				if(paraTextUCase.contains("</T/"))
				{
					//newDocument.removeBodyElement(paraNo);
					insertProcess("in removeParagraphText="+paraText);
					dataTagCnt=1;
				}
				if(dataTagCnt==1)
				{
					List<XWPFRun> runs = paragraph.getRuns();
					String word="";
					XWPFRun run =null;
					for (int r=0; r<runs.size();r++)
					{
						run =runs.get(r);
						word=word+run.getText(0);
					}
					//System.out.println(" word "+word);
					int runSize=runs.size();
					for (int r=0; r<runSize;r++)
					{
						run =runs.get(r);
						run.setText("",0);
						//boolean removeRun=paragraph.removeRun(0);
					}
				}
				//insertProcess("end removeParagraphText");
			}
		}
		catch(Exception e)
		{
			resStr="error in removeParagraphs function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}
		return newDocument;
	}
// end remove paragraph


//start genrateSequence
	public static  int genrateSequence()
	{
		//insertProcess("start genrateSequence seqNo="+seqNo);
		/*try
		{
			String seqQry="select word_rept_proc_seq.nextval from dual";
			PreparedStatement seqQryPs=cn.prepareStatement(seqQry);
			ResultSet	seqQryRs=seqQryPs.executeQuery();
			if(seqQryRs.next())
			{
				seqNo=seqQryRs.getInt(1);
			}
			//insertProcess("end genrateSequence seqNo="+seqNo);
			seqQryRs.close();
			seqQryPs.close();
			String deleteStatement="delete from word_report_process where wre_seqno <="+(seqNo-5);
			PreparedStatement deleteStatementPs=cn.prepareStatement(deleteStatement);
			deleteStatementPs.executeUpdate();
			deleteStatementPs.close();
			cn.commit();
			return seqNo;
		}
		catch(Exception e)
		{
			resStr=" error in genrateSequence function="+e.toString();
			System.out.println(resStr);
			insertProcess(resStr);
		}*/
		return seqNo;
	}
//end genrateSequence

// start insertProcess

	public static  void insertProcess(String processStr)
	{
		/*String insertStatement="";
		try
		{
			processStr=srNo+"-"+processStr.replaceAll("'","''");
			insertStatement="insert into word_report_process(wre_seqno,wre_msg)";
			insertStatement=insertStatement+"values("+seqNo+",'"+processStr+"')";
			PreparedStatement insertStatementPs=cn.prepareStatement(insertStatement);
			insertStatementPs.executeUpdate();
			insertStatementPs.close();
			cn.commit();
			srNo++;
		}
		catch(Exception e)
		{
			System.out.println(" error in insertProcess function insertStatement="+insertStatement+" error="+e.toString());
		}*/
	}
// end insertProcess

}// end of reportInWord

