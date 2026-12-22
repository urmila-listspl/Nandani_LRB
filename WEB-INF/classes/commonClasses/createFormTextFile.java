package commonClasses;
import java.lang.*;
import java.beans.*;
import java.sql.*;
import java.io.File;
import java.io.FileWriter;
import java.io.FileReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.OutputStreamWriter;
import java.io.FileOutputStream;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;
import javax.xml.transform.*;
import javax.xml.transform.dom.*;
import javax.xml.transform.stream.*;

public class createFormTextFile
{
    public static String writeFormTextFile(String path,String xmlName)throws Exception
   {
      	System.out.println("Create Form Text File Start");
		int i=0;
		String tag="";
		String id="";
		String value="";
		String fldnm="";
		String textFileName=path+xmlName.replaceAll(".xml","_text.txt");
		String insertFileName=path+xmlName.replaceAll(".xml","_insert.txt");
		String updateFileName=path+xmlName.replaceAll(".xml","_update.txt");
		String selectFileName=path+xmlName.replaceAll(".xml","_select.txt");
		String deleteFileName=path+xmlName.replaceAll(".xml","_delete.txt");
		File textFileObject = new File(textFileName);
		File insertFileObject = new File(insertFileName);
		File updateFileObject = new File(updateFileName);
		File selectFileObject = new File(selectFileName);
		File deleteFileObject = new File(deleteFileName);
		FileWriter fileWriterObject=new FileWriter(textFileObject);
		FileWriter insertWriterObject=new FileWriter(insertFileObject);
		FileWriter updateWriterObject=new FileWriter(updateFileObject);
		FileWriter selectWriterObject=new FileWriter(selectFileObject);
		FileWriter deleteWriterObject=new FileWriter(deleteFileObject);
	   try
	   {
			String tableNames="";
			String databaseBlock="";
			String tableType="";
			String strText="";
		  //       System.out.println("NM "+name.item(0).getNodeValue());
			String xmlFileName=path+xmlName;

// form text file
			DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
			DocumentBuilder db = dbf.newDocumentBuilder();
			Document doc = db.parse(xmlFileName);
			doc.getDocumentElement().normalize();
			Node item = doc.getChildNodes().item(0);
			NodeList employeeNodeList = doc.getElementsByTagName(item.getNodeName());
			NodeList list = doc.getElementsByTagName("*");

			String xmlArrary[]=new String[list.getLength()];
			String xmlString="";
			int tableCount=0;
			int tblcnt=0;
			//System.out.println(list.getLength());
			String fieldNames[]=new String[list.getLength()]; // for field names list
			String saveRequired[]=new String[list.getLength()]; // for saveRequired property array of each field
			String primarykeyFields[]=new String[list.getLength()]; // for primarykeyFields property array of each table
			String orderBy[]=new String[list.getLength()]; // for primarykeyFields property array of each table
			String foreignkeyFields[]=new String[list.getLength()]; // for foreignkeyFields property array of each table
			String database[]=new String[list.getLength()];
			String fieldQuerys[]=new String[list.getLength()];
			String mapFiedls[]=new String[list.getLength()];
			String columnNames[]=new String[list.getLength()];
			String formatMask[]=new String[list.getLength()];
			String dataType[]=new String[list.getLength()];
			String columnType[]=new String[list.getLength()];
			int fieldCnt=0;
			//System.out.println("element reading start"+list.getLength());
			for (i=0; i<list.getLength(); i++)
			 {
				 // Get element
				 Element element = (Element)list.item(i);
				 Node textNode = list.item(i).getFirstChild();
			//System.out.println(" i =="+i);
				 tag=element.getTagName().trim();
			//System.out.println("tag=="+tag);
				 id=element.getAttribute("id").trim();
			//System.out.println("id=="+id);
				 try
				 {
				   value=textNode.getNodeValue().trim();
			   	 }catch (Exception e){value="`";}
				 strText="$"+tag.trim()+"$";
			//System.out.println("strText=="+strText);
				 if(!id.equals("\r\n")  && !id.equals("") && !id.equals(null))
				 {
					 strText=strText+id;
					 xmlArrary[i]=tag;
					 if(tag.equals("table"))
					 {
						 tableCount++;
						 tblcnt=tableCount-1;
						 tableNames=tableNames+id+",";
						 fieldNames[tblcnt]=id;
						 database[tblcnt]=id;
						 saveRequired[tblcnt]=id;
						 orderBy[tblcnt]="";
					 }
					if(tag.equals("field"))
					 {
					 	fieldNames[tblcnt]=fieldNames[tblcnt]+","+id;
						fldnm="table name ="+tableNames+" field ="+fieldNames[tblcnt];
						//System.out.println("fldnm=="+fldnm);
					 }
				 }
				 if(tag.equals("type"))
				 {
					 tableType=tableType+value+",";
				 }
				 if(tag.equals("database_block"))
				 {
					 databaseBlock=databaseBlock+value+",";
				 }

				 if(value.equals("ô") || value=="ô" || value.compareTo("ô") == 0)
				 {
					 value="`";
				 }
				 if(!value.equals("\r\n") && !value.equals("") && !value.equals(null))
				 {
					 strText=strText+value+"@";
				 }
				 if(tag.equals("fieldquery"))
				 {
				 	 fieldQuerys[tblcnt]=fieldQuerys[tblcnt]+"#"+value;
				 }
				 if(tag.equals("fieldquery_map"))
				 {
				 	 mapFiedls[tblcnt]=mapFiedls[tblcnt]+"#"+value;
				 }
				 if(tag.equals("database"))
				 {
					 if(value.equals(null))
					 {
						 value="n";
					 }
				 	 database[tblcnt]=database[tblcnt]+","+value;
				 }
				 if(tag.equals("column_nm"))
				 {
				 	 columnNames[tblcnt]=columnNames[tblcnt]+","+value;
				 }
				 if(tag.equals("datatype"))
				 {
				 	 dataType[tblcnt]=dataType[tblcnt]+","+value;
				 }
				 if(tag.equals("column_type"))
				 {
				 	 columnType[tblcnt]=columnType[tblcnt]+","+value;
				 }
				 if(tag.equals("format_mask"))
				 {
				 	 formatMask[tblcnt]=formatMask[tblcnt]+","+value;
				 }
				 if(tag.equals("save_required"))
				 {
					 if(value.equals(null))
					 {
						 value="n";
					 }
					 saveRequired[tblcnt]=saveRequired[tblcnt]+","+value;
				 }
				 if(tag.equals("primary_key_fields"))
				 {
					 if(value.equals(null))
					 {
						 value="`";
					 }
					 primarykeyFields[tblcnt]=value;
					 orderBy[tblcnt]=" order by "+value;
				 }
				 if(tag.equals("foreign_key_fields"))
				 {
					 if(value.equals(null))
					 {
						 value="`";
					 }
					 foreignkeyFields[tblcnt]=value;
				 }
				 fileWriterObject.write(strText);
			 }
			//System.out.println("element reading end");
			String tableArray[]=tableNames.split(",");
			String insertQuery[]=new String[tableArray.length];
			String updateQuery[]=new String[tableArray.length];
			String selectQuery[]=new String[tableArray.length];
			//System.out.println("primarykeyFields start");
			for(i=0;i<tableArray.length;i++)
			{
				System.out.println(" primarykeyFields "+primarykeyFields[i]);
				String fieldName[]=primarykeyFields[i].split(",");
				String whereCond="";
				for(int j=0;j<fieldName.length;j++)
				{
					String cond=fieldName[j]+"=%"+fieldName[j];
//					System.out.println(" cond "+cond);
					if(j==0)
					{
						whereCond=" where "+cond;
					}
					else
					{
						whereCond=whereCond+" and "+cond;
					}
				}
				primarykeyFields[i]=whereCond;
				System.out.println(" primarykeyFields "+primarykeyFields[i]);
			}
//		System.out.println("primarykeyFields end");
			//System.out.println("foreignkeyFields start");
			for(i=0;i<tableArray.length;i++)
			{
//				System.out.println(" foreignkeyFields "+foreignkeyFields[i]);
				if(!foreignkeyFields[i].equals("`"))
				{
					int len=0;
					foreignkeyFields[i]=foreignkeyFields[i]+",";
					String fieldName[]=foreignkeyFields[i].split(",");
					String tableName=tableArray[i];
					for(int j=0;j<fieldName.length;j++)
					{
					System.out.println(" j========== "+j);
					    String cond="";
						if(fieldName[j].indexOf(tableName+".")!=-1)
						{
					        cond=fieldName[j].replace(tableName+".","");
						}
						for(int hdrCnt=i;hdrCnt>=0;hdrCnt--)
						{
							if(fieldName[j].indexOf(tableArray[hdrCnt]+".")!=-1)
							{
								cond=cond.replace(tableArray[hdrCnt]+".","%");
							}
						}
						foreignkeyFields[i]=foreignkeyFields[i].replaceAll(fieldName[j],cond);
						//System.out.println(" foreignkeyFields========== "+foreignkeyFields[i]);
					}
					//System.out.println(" foreignkeyFields[i] "+foreignkeyFields[i]);
					foreignkeyFields[i]=foreignkeyFields[i].substring(0,foreignkeyFields[i].length()-1);
					if(foreignkeyFields[i].indexOf(",")!=-1)
					{
						foreignkeyFields[i]=" where "+foreignkeyFields[i].replaceAll(","," and ");
					}
					else
					{
						foreignkeyFields[i]=" where "+foreignkeyFields[i];
					}
				}
				else
				{
					foreignkeyFields[i]="";
				}
			}
			//System.out.println("foreignkeyFields end");
			//System.out.println("tableArray start");
			String tableTypeArray[]=tableType.split(",");
			String databaseBlockArray[]=databaseBlock.toUpperCase().split(",");
			for(i=0;i<tableArray.length;i++)
			{
				System.out.println(" table Name "+tableArray[i]+"==="+tableTypeArray[i]);

				if(database[i].length()>0 )//&& databaseBlockArray[i].equals("Y"))
				{
					String fieldArray[]=fieldNames[i].split(",");
					String columnArray[]=columnNames[i].split(",");
					String dataTypeArray[]=dataType[i].split(",");
					String columnTypeArray[]=columnType[i].split(",");
					String formatMaskArray[]=formatMask[i].split(",");
					String fieldQuerysArrary[]=fieldQuerys[i].split("#");
					String mapFiedlsArray[]=mapFiedls[i].split("#");
					String fieldValues="";
					String saveRequiredArray[]=saveRequired[i].toLowerCase().split(",");
					String databaseArray[]=database[i].toLowerCase().split(",");
					selectQuery[i]="select ";
					insertQuery[i]=" insert into "+tableArray[i]+"( ";
					updateQuery[i]=" update "+tableArray[i]+" set ";
					fieldCnt=0;
					for(int j=1;j<fieldArray.length;j++)
					{
						String dataTypeStr=dataTypeArray[j].toLowerCase();
						String columnTypeStr=columnTypeArray[j].toLowerCase();
						int noOfFields=fieldArray.length;
						String columnName=columnArray[j];
						if(tableTypeArray[i].equals("detail"))
						{
							noOfFields=fieldArray.length-2;
						}
						if(j<noOfFields)
						{
							if(databaseArray[j].equals("y"))
							{

									if(columnTypeStr.equals("ch"))
									{
										String ch="decode("+columnArray[j]+",'Y',1,0) "+fieldArray[j];
										selectQuery[i]=selectQuery[i]+ch+",";
									}
									else if(columnArray[j].equals(fieldArray[j]))
									{
										if(dataTypeStr.indexOf("date")!=-1)
										{
											columnArray[j]="to_char("+columnArray[j]+",'"+formatMaskArray[j]+"') " + columnArray[j];
										}
										selectQuery[i]=selectQuery[i]+columnArray[j]+",";
									}
									else
									{
										if(dataTypeStr.indexOf("date")!=-1)
										{
											columnArray[j]="to_char("+columnArray[j]+",'"+formatMaskArray[j]+"') " ;
										}
										selectQuery[i]=selectQuery[i]+columnArray[j]+" "+fieldArray[j]+",";
									}
							}
							else
							{
									String fieldValue="''";
									for(int mapFiledsCnt=0;mapFiledsCnt<mapFiedlsArray.length;mapFiledsCnt++)
									{
										if(mapFiedlsArray[mapFiledsCnt].equals(fieldArray[j]))
										{
											for(int fieldRepCnt=0;fieldRepCnt<fieldArray.length;fieldRepCnt++)
											{
												if(fieldQuerysArrary[mapFiledsCnt].indexOf(fieldArray[fieldRepCnt])!=-1 && databaseArray[fieldRepCnt].equals("y"))
												{
													fieldQuerysArrary[mapFiledsCnt]=fieldQuerysArrary[mapFiledsCnt].replace("%"+fieldArray[fieldRepCnt],fieldArray[fieldRepCnt]);
												}
											}
											fieldValue=" ("+fieldQuerysArrary[mapFiledsCnt]+")";
											break;
										}
									}
									if(tableTypeArray[i].equals("master"))// !(fieldValue.equals("''") && ))
									{
										selectQuery[i]=selectQuery[i]+fieldValue+" "+fieldArray[j]+",";
									}
									else
									{
										selectQuery[i]=selectQuery[i]+fieldValue+" "+fieldArray[j]+",";
									}
							}
						}
						//System.out.println(" saveRequiredArray[j] "+saveRequiredArray[j]);
						if(!saveRequiredArray[j].equals(null) && saveRequiredArray[j].equals("y"))
						{
								insertQuery[i]=insertQuery[i]+columnName+" ,";
								String fieldValueStr="%"+fieldArray[j];
								fieldValues=fieldValues+fieldValueStr+" ,";
								updateQuery[i]=updateQuery[i]+columnName+" = "+fieldValueStr+" ,";
						}
					}
					int len=0;
					String fieldList="";
					if(fieldValues.length()==0)
					{
						fieldList=fieldValues;
					}
					else
					{
						fieldList=fieldValues.substring(0,fieldValues.length()-1);
					}
					//System.out.println(fieldValues+" fieldValues.length() "+fieldValues.length());
					len=insertQuery[i].length()-1;
					insertQuery[i]=insertQuery[i].substring(0,len)+" ) values( "+fieldList+" ) "+" ### ";
					len=updateQuery[i].length()-1;
					updateQuery[i]=updateQuery[i].substring(0,len)+primarykeyFields[i]+" ### ";
					insertWriterObject.write(insertQuery[i]);
					updateWriterObject.write(updateQuery[i]);
					len=selectQuery[i].length()-1;
					selectQuery[i]=selectQuery[i].substring(0,len);
					if(i!=0)
					{
						selectQuery[i]=selectQuery[i]+" from "+tableArray[i]+" "+foreignkeyFields[i]+orderBy[i]+" ### ";
					}
					else
					{
						selectQuery[i]=selectQuery[i].substring(0,len)+" from "+tableArray[i]+" "+primarykeyFields[i]+orderBy[i]+" ### ";
					}
					selectWriterObject.write(selectQuery[i]);
					deleteWriterObject.write("delete from "+tableArray[i]+primarykeyFields[i]+" ### ");
				}
			}
			//System.out.println("tableArray end");
         	fileWriterObject.close();
         	insertWriterObject.close();
         	updateWriterObject.close();
         	selectWriterObject.close();
         	deleteWriterObject.close();
         	System.out.println("Create Form Text File end");
      }
      catch (Exception e)
      {
		fileWriterObject.close();
		insertWriterObject.close();
		updateWriterObject.close();
		selectWriterObject.close();
		deleteWriterObject.close();
        throw new Exception(fldnm+"=="+i+"=tag="+tag+"=id="+id+"=value="+value+ " Error in createFormTextFile  "+e.toString());
      }
   return "sucess";
   }
}