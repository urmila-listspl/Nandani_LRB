package commonClasses;
import java.lang.*;
import java.beans.*;
import java.sql.*;
import java.io.File;
import java.io.FileWriter;
import java.io.FileReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.*;
import javax.xml.transform.dom.*;
import javax.xml.transform.stream.*;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;

public class formBuilder
{
   public static String formBuildFun(Connection conn,String path,String companyCode,String entryFormReq,String formatType,String crmCode,String formatCode,String formatTitle,String tableName)throws Exception
   {
	String formBuildStr="Y";
	String jsStr="";
	String jspStr="";
	String xmlStr="";
	try
	  {
			String tableExistStr=tableExist(tableName,conn);
//			System.out.println("\n tableExistStr = "+tableExistStr);
			if(tableExistStr.equals("N"))
			{
				String tableCreated=tableCreate(tableName,formatCode,conn);
			}
			String tmpTableName=tableName+"_TMP";
			String tmpTableExistStr=tableExist(tmpTableName,conn);
//			System.out.println("\n tmpTableExistStr = "+tmpTableExistStr);
			if(tmpTableExistStr.equals("N"))
			{
				String tmpTableCreated=tmpTableCreate(tableName,tmpTableName,conn);
			}

			if(tableExistStr.equals("Y") && formatType.equals("BASE"))
			{
				String alterTableStr=alterTable(tableName,formatCode,conn);
			}
			if(entryFormReq.equals("Y") )
			{
				jsStr=createJs(path,crmCode,companyCode,formatType,formatCode,tableName,conn);
				jspStr=createJsp(path,crmCode,companyCode,formatType,formatCode,formatTitle,tableName,conn);
				xmlStr=createXml(path,crmCode,companyCode,formatType,formatCode,formatTitle,tableName,conn);
			}
     }
     catch(Exception e)
       {
		   formBuildStr="N";
           throw new Exception(" formBuildNot Done ==> "+e.toString());
       }
      return formBuildStr;
   }

   public static String createFolder(String path) throws Exception
   {
	 String createFolderStr="Y";
	 try
	 {
		 File file=new File(path);
		 if (!file.exists())
		 {
		 	file.mkdir();
		  }
     }
     catch(Exception e)
       {
		   createFolderStr="N";
           throw new Exception(" createFolder Done ==> "+e.toString());
       }
      return createFolderStr;
   }

   public static String tableExist(String tableName,Connection conn) throws Exception
   {
   	String tableExistStr="Y";
	tableName=tableName.toUpperCase();
	//System.out.println("\n Start tableExist = ");
   try{
		String tableQry="select decode(count(1),0,'N','Y') cnt from user_tables where table_name='"+tableName+"'";
		PreparedStatement  tablePs= conn.prepareStatement(tableQry);
		//System.out.println("\n tableQry = "+tableQry);
		ResultSet tableRs=tablePs.executeQuery();
		if(tableRs.next())
		{
			tableExistStr=tableRs.getString(1);
		}
      }
      catch (Exception e)
      {
		  tableExistStr="N";
          throw new Exception(" tableExist Not Done ==> "+e.toString());
      }
	  //System.out.println("\n End tableExist = ");
      return tableExistStr;
   }

   public static String tableCreate(String tableName,String formatCode,Connection conn) throws Exception
   {
	String createTable="Y";
	//System.out.println("\n Start tableCreate = ");

   try{
		String dataformatcoltlrQry="select dfc_basecolname, decode(dfc_datatype,'C','varchar2',decode(dfc_datatype,'D','date','number')) ";
		dataformatcoltlrQry=dataformatcoltlrQry+" dfc_datatype,nvl(dfc_width,0) dfc_width from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' and dfc_crmcode is null order by dfc_dispseq";
		PreparedStatement dataformatcoltlrPs= conn.prepareStatement(dataformatcoltlrQry);
		ResultSet dataformatcoltlrRs=dataformatcoltlrPs.executeQuery();
		//System.out.println("\n dataformatcoltlrQry = "+dataformatcoltlrQry);
		String createTableQry="create table "+tableName+"(";
		int cnt=0;
		while(dataformatcoltlrRs.next())
		{
			String dfc_basecolname=dataformatcoltlrRs.getString(1);
			String dfc_datatype=dataformatcoltlrRs.getString(2);
			String dfc_width=dataformatcoltlrRs.getString(3);
			if(dfc_width.equals("0"))
			{
				dfc_width="";
			}
			else
			{
				dfc_width="("+dfc_width+")";

			}
			if(cnt==0)
			{
				createTableQry=createTableQry+dfc_basecolname+" "+dfc_datatype+dfc_width;
			}
			else
			{
				createTableQry=createTableQry+","+dfc_basecolname+" "+dfc_datatype+dfc_width;
			}
			cnt++;
		}
		dataformatcoltlrRs.close();
		dataformatcoltlrPs.close();
		createTableQry=createTableQry+",pkcond varchar2(4000),insupd varchar2(1)";
		createTableQry=createTableQry+",importby varchar2(20),importdate date";
		createTableQry=createTableQry+",importyear number,importno number";
		createTableQry=createTableQry+",company varchar2(20))";
		//System.out.println("\n createTableQry = "+createTableQry);
		PreparedStatement createTableQryPs= conn.prepareStatement(createTableQry);
		cnt=createTableQryPs.executeUpdate();
      }
      catch (Exception e)
      {
		  createTable="N";
          throw new Exception(" tableCreate Not Done ==> "+e.toString());
      }
	//  System.out.println("\n End tableCreate = ");
      return createTable;
   }

   public static String tmpTableCreate(String tableName,String tmpTableName,Connection conn) throws Exception
   {
	String createTable="Y";
	//System.out.println("\n Start tmpTableCreate = ");

   try{
		String createTmpTableQry="create table "+tmpTableName+" as (select * from "+tableName+" where 1=2)";
		System.out.println("\n createTmpTableQry = "+createTmpTableQry);
		PreparedStatement createTmpTableQryPs= conn.prepareStatement(createTmpTableQry);
		int cnt=createTmpTableQryPs.executeUpdate();

		String alterTmpTableAddQry="alter table "+tableName+"_TMP add (rowno number,rowstatus varchar2(1),uploadstatus varchar2(1))";
		PreparedStatement alterTmpTableAddQryPs= conn.prepareStatement(alterTmpTableAddQry);
		alterTmpTableAddQryPs.executeUpdate();
		alterTmpTableAddQryPs.close();

      }
      catch (Exception e)
      {
		  createTable="N";
          throw new Exception(" tmpTableCreate Not Done ==> "+e.toString());
      }
	//  System.out.println("\n End tmpTableCreate = ");
      return createTable;
   }

   public static String alterTable(String tableName,String formatCode,Connection conn) throws Exception
   {
	//System.out.println("\n Start alterTable = ");
	String tableAltered="Y";
	tableName=tableName.toUpperCase();
   try{
	//		System.out.println("\n in alterTable ");
			String dataformatcoltlrQry="select dfc_basecolname, decode(dfc_datatype,'C','VARCHAR2',decode(dfc_datatype,'D','DATE','NUMBER')) ";
			dataformatcoltlrQry=dataformatcoltlrQry+" dfc_datatype, nvl(dfc_width,0) dfc_width from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' and dfc_crmcode is null order by dfc_dispseq";
			//System.out.println("\n dataformatcoltlrQry = "+dataformatcoltlrQry);
			PreparedStatement dataformatcoltlrPs= conn.prepareStatement(dataformatcoltlrQry);
			ResultSet dataformatcoltlrRs=dataformatcoltlrPs.executeQuery();
			String columnNmDtDlStr[]=tableColumnStr(tableName,conn).split("###");
			String columnNameStr=columnNmDtDlStr[0];
			String columnNameArray[]=columnNameStr.split(",");
			String columnDatatypeStr=columnNmDtDlStr[1];
			String columnDatatypeArray[]=columnDatatypeStr.split(",");
			String columnDatalengthStr=columnNmDtDlStr[2];
			String columnDatalengthArray[]=columnDatalengthStr.split(",");

			String alterTableAddQry="X";
			String alterTmpTableAddQry="X";
			String alterTableModifyQry="X";
			String alterTmpTableModifyQry="X";
			int addFlag=0;
			int modifyFlag=0;
			int addFlagExe=0;
			int modifyFlagExe=0;

			while(dataformatcoltlrRs.next())
			{
				String dfc_basecolname=dataformatcoltlrRs.getString(1).toLowerCase();
				String dfc_datatype=dataformatcoltlrRs.getString(2);
				String dfc_width=dataformatcoltlrRs.getInt(3)+"";
				String dfc_width_val=dfc_width;
				if(dfc_width.equals("0"))
				{
					dfc_width="";
				}
				else
				{
					dfc_width="("+dfc_width+")";

				}
				addFlag=0;
				modifyFlag=0;
				for(int colCnt=0;colCnt<columnNameArray.length;colCnt++)
				{
					columnNameArray[colCnt]=columnNameArray[colCnt].trim();
					dfc_basecolname=dfc_basecolname.trim();
					columnDatalengthArray[colCnt]=columnDatalengthArray[colCnt].trim();
					columnDatatypeArray[colCnt]=columnDatatypeArray[colCnt].trim();
					dfc_width_val=dfc_width_val.trim();
					dfc_datatype=dfc_datatype.trim();
					if(columnNameArray[colCnt].equals(dfc_basecolname))
					{
						addFlag=1;
						if(!columnDatatypeArray[colCnt].equals("DATE"))
						{
							if(Integer.parseInt(dfc_width_val)>Integer.parseInt(columnDatalengthArray[colCnt]))
							{
								modifyFlag=1;
							}
							if(!columnDatatypeArray[colCnt].equals(dfc_datatype))
							{
								modifyFlag=1;
							}
						}
						break;
					}
				}
				if(addFlag==0)
				{
					addFlagExe=1;
					if(alterTableAddQry.equals("X"))
					{
						alterTableAddQry="alter table "+tableName+" add ("+dfc_basecolname+" "+dfc_datatype+dfc_width;
						alterTmpTableAddQry="alter table "+tableName+"_TMP add ("+dfc_basecolname+" "+dfc_datatype+dfc_width;
					}
					else
					{
						alterTableAddQry=alterTableAddQry+","+dfc_basecolname+" "+dfc_datatype+dfc_width;
						alterTmpTableAddQry=alterTmpTableAddQry+","+dfc_basecolname+" "+dfc_datatype+dfc_width;
					}
				}
				if(modifyFlag==1)
				{
					modifyFlagExe=1;
					if(alterTableModifyQry.equals("X"))
					{
						alterTableModifyQry="alter table "+tableName+" modify ("+dfc_basecolname+" "+dfc_datatype+dfc_width;
						alterTmpTableModifyQry="alter table "+tableName+"_TMP modify ("+dfc_basecolname+" "+dfc_datatype+dfc_width;
					}
					else
					{
						alterTableModifyQry=alterTableModifyQry+","+dfc_basecolname+" "+dfc_datatype+dfc_width;
						alterTmpTableModifyQry=alterTmpTableModifyQry+","+dfc_basecolname+" "+dfc_datatype+dfc_width;
					}
				}
			}
			dataformatcoltlrPs.close();
			dataformatcoltlrRs.close();
			if(addFlagExe==1)
			{
				alterTableAddQry=alterTableAddQry+")";
				//System.out.println("\n alterTableAddQry = "+alterTableAddQry);
				PreparedStatement alterTableAddQryPs= conn.prepareStatement(alterTableAddQry);
				alterTableAddQryPs.executeUpdate();
				alterTableAddQryPs.close();
				alterTmpTableAddQry=alterTmpTableAddQry+")";
				//System.out.println("\n alterTmpTableAddQry = "+alterTmpTableAddQry);
				PreparedStatement alterTmpTableAddQryPs= conn.prepareStatement(alterTmpTableAddQry);
				alterTmpTableAddQryPs.executeUpdate();
				alterTmpTableAddQryPs.close();
			}
			if(modifyFlagExe==1)
			{
				alterTableModifyQry=alterTableModifyQry+")";
				//System.out.println("\n alterTableModifyQry = "+alterTableModifyQry);
				PreparedStatement alterTableModifyQryPs= conn.prepareStatement(alterTableModifyQry);
				alterTableModifyQryPs.executeUpdate();
				alterTableModifyQryPs.close();
				alterTmpTableModifyQry=alterTmpTableModifyQry+")";
				//System.out.println("\n alterTmpTableModifyQry = "+alterTmpTableModifyQry);
				PreparedStatement alterTmpTableModifyQryPs= conn.prepareStatement(alterTmpTableModifyQry);
				alterTmpTableModifyQryPs.executeUpdate();
				alterTmpTableModifyQryPs.close();
			}
			String colNameListStr[]={"rowstatus varchar2(1)","uploadstatus varchar2(1)","rowno number","pkcond varchar2(4000)","insupd varchar2(1)","importby varchar2(20)","importdate date","importyear number","importno number","company varchar2(20)"};
			for(int colCnt=0;colCnt<colNameListStr.length;colCnt++)
			{
				try
				{
					if(colCnt>2)
					{
						alterTableAddQry="alter table "+tableName+" add ("+colNameListStr[colCnt]+")";
						PreparedStatement alterTableAddQryPs= conn.prepareStatement(alterTableAddQry);
						alterTableAddQryPs.executeUpdate();
						alterTableAddQryPs.close();
					}

				}
				catch(Exception e){}
				try
				{
					alterTmpTableAddQry="alter table "+tableName+"_TMP add ("+colNameListStr[colCnt]+")";
					PreparedStatement alterTmpTableAddQryPs= conn.prepareStatement(alterTmpTableAddQry);
					alterTmpTableAddQryPs.executeUpdate();
					alterTmpTableAddQryPs.close();
				}
				catch(Exception e){}
		}
      }
      catch (Exception e)
      {
		  tableAltered="N";
          throw new Exception(" tableCreate Not Done ==> "+e.toString());
      }
	//  System.out.println("\n End alterTable = ");
      return tableAltered;
   }

   public static String tableColumnStr(String tableName,Connection conn) throws Exception
   {
	//  System.out.println("\n Start tableColumnStr = ");

	   String columnNameStr="X";
	   try
	   {
			String tableColumnStr="select distinct column_name,data_type,data_length from all_tab_columns ";
			tableColumnStr=tableColumnStr+" where table_name='"+tableName+"'";
			tableColumnStr=tableColumnStr+" and owner = (select user from dual)";
//			System.out.println("\n tableColumnStr = "+tableColumnStr);
			PreparedStatement tableColumnStrPs= conn.prepareStatement(tableColumnStr);
			ResultSet tableColumnStrRs=tableColumnStrPs.executeQuery();
			String columnDatatypeStr="X";
			String columnDatalengthStr="X";
			while(tableColumnStrRs.next())
			{
				String columnName=tableColumnStrRs.getString(1).toLowerCase();
				if(columnNameStr.equals("X"))
				{
					columnNameStr=tableColumnStrRs.getString(1).toLowerCase();
					columnDatatypeStr=tableColumnStrRs.getString(2);
					columnDatalengthStr=tableColumnStrRs.getInt(3)+"";
				}
				else
				{
					columnNameStr=columnNameStr+","+tableColumnStrRs.getString(1).toLowerCase();
					columnDatatypeStr=columnDatatypeStr+","+tableColumnStrRs.getString(2);
					columnDatalengthStr=columnDatalengthStr+","+tableColumnStrRs.getString(3);
				}
			}
			columnNameStr=columnNameStr+"###"+columnDatatypeStr+"###"+columnDatalengthStr;
			tableColumnStrPs.close();
			tableColumnStrRs.close();
     }
     catch(Exception e)
       {
           throw new Exception(" tableColumnStr Not Done ==> "+e.toString());
       }
    //System.out.println("\n End tableColumnStr = ");
	return columnNameStr;
	}

   public static String createJs(String path,String crmCode,String companyCode,String formatType,String formatCode,String tableName,Connection conn) throws Exception
   {
    //System.out.println("\n Start createJs = ");
		String jsStr="Y";
		String fileName="";
		String pkFields="";
		if(formatType.equals("BASE"))
		{
			fileName=path+"/MAN/js/"+formatCode.toLowerCase()+".js";
		}
		else
		{
			fileName=path+"/MAN/js/"+formatCode.toLowerCase()+"_"+crmCode.toLowerCase()+".js";
		}
		File jsFile=new File(fileName);
		FileWriter jsFileWrite=new FileWriter(jsFile);;
		try
		{
			String dataformatcoltlrQry="select dfc_basecolname,dfc_datatype,nvl(dfc_lovtable,'`') dfc_lovtable,nvl(dfc_lovcol1,'`') dfc_lovcol1,nvl(dfc_lovcol2,'`') dfc_lovcol2 from dataformatcoltlr where dfc_formatcode ='"+formatCode+"'";
			dataformatcoltlrQry=dataformatcoltlrQry+" and nvl(dfc_crmcode,'X') =nvl('"+crmCode+"','X') ";
			dataformatcoltlrQry=dataformatcoltlrQry+"and nvl(dfc_partofpk,'N')='Y' order by dfc_dispseq";

			PreparedStatement dataformatcoltlrPs= conn.prepareStatement(dataformatcoltlrQry);
			ResultSet dataformatcoltlrRs=dataformatcoltlrPs.executeQuery();
			String columnstr="1";
			String pkColumn="";
			while(dataformatcoltlrRs.next())
			{
				String columnName=dataformatcoltlrRs.getString(1).toLowerCase();
				String dataType=dataformatcoltlrRs.getString(2);
				String dfc_lovtable=dataformatcoltlrRs.getString(3);
				String dfc_lovcol1=dataformatcoltlrRs.getString(4);
				String dfc_lovcol2=dataformatcoltlrRs.getString(5);
				if(columnstr.equals("1"))
				{
					pkFields=columnName;
				}
				else
				{
					pkFields=pkFields+","+columnName;
				}
				if(dataType.equals("D"))
				{
					columnName="to_char("+columnName+",'dd/mm/yyyy') "+columnName;
				}
				if(columnstr.equals("1"))
				{
					columnstr=columnName;
				}
				else
				{
					columnstr=columnstr+","+columnName;
				}
				if(!dfc_lovtable.equals("`"))
				{
					if(!dfc_lovtable.equals(tableName))
					{
						columnstr=columnstr+",(select "+dfc_lovcol2+" from "+dfc_lovtable+" where "+dfc_lovcol1+"="+columnName+") "+dfc_lovcol2;
					}
				}
			}
			dataformatcoltlrPs.close();
			dataformatcoltlrRs.close();
			pkColumn=pkFields;
			pkFields=","+pkFields+",";
			dataformatcoltlrQry="select dfc_basecolname,dfc_datatype,nvl(dfc_lovtable,'`') dfc_lovtable,nvl(dfc_lovcol1,'`') dfc_lovcol1,nvl(dfc_lovcol2,'`') dfc_lovcol2 from dataformatcoltlr where dfc_formatcode ='"+formatCode+"'";
			dataformatcoltlrQry=dataformatcoltlrQry+" and nvl(dfc_crmcode,'X') =nvl('"+crmCode+"','X') ";
			dataformatcoltlrQry=dataformatcoltlrQry+"and nvl(dfc_partofpk,'N')='N' order by dfc_dispseq";
//			 System.out.println(" in  createJs ="+dataformatcoltlrQry);

			PreparedStatement dataformatcoltlrPs_1= conn.prepareStatement(dataformatcoltlrQry);
			ResultSet dataformatcoltlrRs_1=dataformatcoltlrPs_1.executeQuery();
			while(dataformatcoltlrRs_1.next())
			{
				String columnName=dataformatcoltlrRs_1.getString(1).toLowerCase();
				String dataType=dataformatcoltlrRs_1.getString(2);
				String dfc_lovtable=dataformatcoltlrRs_1.getString(3);
				String dfc_lovcol1=dataformatcoltlrRs_1.getString(4);
				String dfc_lovcol2=dataformatcoltlrRs_1.getString(5);
				if(dataType.equals("D"))
				{
					columnName="to_char("+columnName+",'dd/mm/yyyy') "+columnName;
				}
				if(columnstr.equals("1"))
				{
					columnstr=columnName;
				}
				else
				{
					columnstr=columnstr+","+columnName;
				}
				if(!dfc_lovtable.equals("`"))
				{
					if(!dfc_lovtable.equals(tableName))
					{
						columnstr=columnstr+",(select "+dfc_lovcol2+" from "+dfc_lovtable+" where "+dfc_lovcol1+"="+columnName+") "+dfc_lovcol2;
					}
				}
			}
//			 System.out.println(" in  createJs ="+columnstr);
			tableName=tableName.toLowerCase();
			jsFileWrite.write("var tableObject='';");
			jsFileWrite.write("\nvar pkFields='';");
			jsFileWrite.write("\nvar lastKeyFields='';");
			jsFileWrite.write("\nvar rowNoStr='X';");
			jsFileWrite.write("\nvar mainSelectQuery='';");
			jsFileWrite.write("\nvar selRowId;");
			jsFileWrite.write("\nfunction extraOnProgramLoad()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\ttableObject=getGridObject('"+tableName+"');");
			jsFileWrite.write("\n\tpkFields=getPropertyValue(bean[1],'','primary_key_fields');");
			jsFileWrite.write("\n\tvar pkFieldsStr=pkFields.split(',');");
			jsFileWrite.write("\n\tlastKeyFields=pkFieldsStr[pkFieldsStr.length-1];");
			jsFileWrite.write("\n\tmainSelectQuery=\"select "+columnstr+" from "+tableName+"\";");
			jsFileWrite.write("\n\tgenerateSaveText();");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extraOnFieldFocus(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extraOnFieldBlur(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar curObjValue=currentObject.value;");
			jsFileWrite.write("\n\tif(currentObject.type=='checkbox')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\tif(currentObject.checked)");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tcurObjValue='Y'");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tcurObjValue='N'");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\tvar columnName=(currentObject.id).replace('mst','');");
			jsFileWrite.write("\n\tselRowId=tableObject.getSelectedId();");
			jsFileWrite.write("\n\tvar valStr=tableObject.cells(selRowId,getColumnNo(tableObject,columnName)).getValue();");
			jsFileWrite.write("\n\tvar nocol = tableObject.getColumnCount()-1;");
			jsFileWrite.write("\n\tvar valueStr=tableObject.cells(selRowId,nocol).getValue();");
			jsFileWrite.write("\n\tif(valueStr!=0 && valStr!=curObjValue)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tif(valueStr.indexOf('~U~')==-1)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tvalueStr=valueStr+'~U~';");
			jsFileWrite.write("\n\t\t\taddRowId(selRowId);");
			jsFileWrite.write("\n\t\t\ttableObject.cells(selRowId,nocol).setValue(valueStr);");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\ttableObject.cells(selRowId,getColumnNo(tableObject,columnName)).setValue(curObjValue);");
			jsFileWrite.write("\n\tif(columnName==lastKeyFields)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar rowno=dupChecking();");
			jsFileWrite.write("\n\t\tif(rowno!=0)");
			jsFileWrite.write("\n\t\t{");
		   	jsFileWrite.write("\n\t\t\tvalidFlag=1;");
			jsFileWrite.write("\n\t\t\tvalidFieldFlag=1;");
		   	jsFileWrite.write("\n\t\t\tshowAlert('1507^',' '+rowno,'',1);");
		   	jsFileWrite.write("\n\t\t\treturn false;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\telse");
			jsFileWrite.write("\n\t\t{");
		   	jsFileWrite.write("\n\t\t\tfetchMasterData();");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction preValidation(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); ");
			jsFileWrite.write("\n\treturn status; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extra_cell_validation(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval); ");
			jsFileWrite.write("\n\tdocument.getElementById(\"mst\"+colnm).value=colval;");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tfetchMasterData();");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\tselRowId=gridobj.getSelectedId();");
			jsFileWrite.write("\n\tvar nocol = gridobj.getColumnCount()-1;");
			jsFileWrite.write("\n\tvar valueStr=gridobj.cells(selRowId,nocol).getValue();");
			jsFileWrite.write("\n\tif(valueStr!=0)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tif(valueStr.indexOf('~U~')==-1)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\tvalueStr=valueStr+'~U~';");
			jsFileWrite.write("\n\t\tgridobj.cells(selRowId,nocol).setValue(valueStr);");
			jsFileWrite.write("\n\t\taddRowId(selRowId);");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\treturn status; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction doOnRowSelected(id)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tdoOnRowSelected_V1(this);");
			jsFileWrite.write("\n\taddRowId(id);");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction myKeyListener(ev,key)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn '';");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction save_fun()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\ttableObject.selectRow(0,false);");
			jsFileWrite.write("\n\trowNoStr=rowNoStr.replace(/X/g,'');");
			jsFileWrite.write("\n\trowNoStr=rowNoStr.replace(/,,/g,',');");
			jsFileWrite.write("\n\trowNoStr=rowNoStr.substr(1,rowNoStr.length-2);");
			jsFileWrite.write("\n\tsaveData(tableObject,rowNoStr);");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction afterExecuteQuery(tableName)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction onTabInt()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tdata_tabbar.attachEvent(\"onSelect\",tabSelect);");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction tabSelect(clickTab,exitTab)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\nif(clickTab=='dataForm')");
			jsFileWrite.write("\n{\n\tvar rowId=tableObject.getSelectedId();");
			jsFileWrite.write("\n\tif(isBlank(rowId))");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tshowAlert('3505^','','',1);");
			jsFileWrite.write("\n\t\treturn false;");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\telse");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar noOfColumn=tableObject.getColumnCount()-2;");
			jsFileWrite.write("\n\t\tvar pkFields=\""+pkFields+"\";");
			jsFileWrite.write("\n\t\tfor(var i=0;i<noOfColumn;i++)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tvar valueStr=tableObject.cells(rowId,i).getValue();");
			jsFileWrite.write("\n\t\t\tvar columnName=\"mst\"+getColumnNm(tableObject,i);");
			jsFileWrite.write("\n\t\t\tif(document.getElementById(columnName).type=='checkbox')");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\tif(valueStr=='Y')");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tvalueStr=true;");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tvalueStr=false;");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\tdocument.getElementById(columnName).value=valueStr;");
			jsFileWrite.write("\n\t\t\tvar dtlColumnName=','+columnName.replace('mst','')+',';");
			jsFileWrite.write("\n\t\t\tif(pkFields.indexOf(dtlColumnName)!=-1)");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tvar lastColNo=tableObject.getColumnCount()-1;");
			jsFileWrite.write("\n\t\t\t\tvar lastCellVal=tableObject.cells(tableObject.getSelectedId(),lastColNo).getValue();");
			jsFileWrite.write("\n\t\t\t\tif(lastCellVal==0)");
			jsFileWrite.write("\n\t\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tdocument.getElementById(columnName).disabled=false;");
			jsFileWrite.write("\n\t\t\t\t}");
			jsFileWrite.write("\n\t\t\t\telse");
			jsFileWrite.write("\n\t\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tdocument.getElementById(columnName).disabled=true;");
			jsFileWrite.write("\n\t\t\t\t}");
			jsFileWrite.write("\n\t\t\t}//end if pkFields");
			jsFileWrite.write("\n\t\t}//end for loop");
			jsFileWrite.write("\n\t}//end else tabclick");
			jsFileWrite.write("\n\t}//end tabclick if");
			jsFileWrite.write("\n\t\treturn true;");
			jsFileWrite.write("\n}//end function tabSelect");
			jsFileWrite.write("\nfunction addRow()");
			jsFileWrite.write("\n{\n\taddRowInGrid('"+tableName.toLowerCase()+"');");
			//jsFileWrite.write("\n\tdata_tabbar.setTabActive('dataForm');");
			jsFileWrite.write("\n\tselRowId=tableObject.getSelectedId();");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction fetchFilterData()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tpkFields=getPropertyValue(bean[1],'','primary_key_fields');");
			jsFileWrite.write("\n\tvar pkFieldsStr=pkFields.split(',');");
			jsFileWrite.write("\n\tlastKeyFields=pkFieldsStr[pkFieldsStr.length-1];");
			jsFileWrite.write("\n\tselectQuery=mainSelectQuery;");
			jsFileWrite.write("\n\tvar whereCondition=\" where 'x'='x' \";");
			jsFileWrite.write("\n\tvar totalColumn=tableObject.getColumnCount()-2;");
			jsFileWrite.write("\n\tvar filterFlag=0;");
			jsFileWrite.write("\n\tfor(var columnNo=0;columnNo<totalColumn;columnNo++)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar fieldName=getColumnNm(tableObject,columnNo).toLowerCase();");
			jsFileWrite.write("\n\t\tvar datatype=getPropertyValue('"+tableName+"'"+",fieldName,\"datatype\").toLowerCase();");
			jsFileWrite.write("\n\t\tvar columnName=getPropertyValue('"+tableName+"'"+",fieldName,\"column_nm\").toLowerCase();");
			jsFileWrite.write("\n\t\tvar fieldValue=tableObject.getFilterElement(columnNo).value;");
			jsFileWrite.write("\n\t\tif(fieldValue!='')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tfieldValue=create_valid_str(datatype,fieldValue);");
			jsFileWrite.write("\n\t\t\twhereCondition=whereCondition+\" and lower(\"+columnName+\") like lower(\"+fieldValue+\")||'%'\";");
			jsFileWrite.write("\n\t\tfilterFlag=1;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\tif(filterFlag==1)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tselectQuery=selectQuery+whereCondition"+"+\" order by \"+\""+pkColumn+"\";");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\telse");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tselectQuery=selectQuery"+"+\" order by \"+\""+pkColumn+"\";");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\tnewExecuteQuery('"+tableName+"',\"nill\",\"jsplib/exeLoadData.jsp\",\"n\",moduleName,'detail',selectQuery);");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction dupChecking()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar curRowNo=tableObject.getSelectedId();");
			jsFileWrite.write("\n\tvar noOfRow= tableObject.getRowsNum();");
			jsFileWrite.write("\n\tvar noOfCol = tableObject.getColumnCount();");
			jsFileWrite.write("\n\tvar mstValueStr='~';");
			jsFileWrite.write("\n\tvar pkFieldsStr=pkFields.split(',');");
			jsFileWrite.write("\n\tfor(var cnt=0;cnt<pkFieldsStr.length;cnt++)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar val=tableObject.cells(curRowNo,getColumnNo(tableObject,pkFieldsStr[cnt])).getValue();");
			jsFileWrite.write("\n\t\tmstValueStr=mstValueStr+val+'~';");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\tfor(var rowCount=0;rowCount<noOfRow;rowCount++)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar valueStr='~';");
			jsFileWrite.write("\n\t\tfor(var cnt=0;cnt<pkFieldsStr.length;cnt++)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tvar val=tableObject.cells(tableObject.getRowId(rowCount),getColumnNo(tableObject,pkFieldsStr[cnt])).getValue();");
			jsFileWrite.write("\n\t\t\tvalueStr=valueStr+val+'~';");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\tvar lastVal=tableObject.cells(tableObject.getRowId(rowCount),(noOfCol-1)).getValue();");
			jsFileWrite.write("\n\t\tif (lastVal.indexOf('-1')==-1 && tableObject.getRowIndex(curRowNo)!=rowCount && mstValueStr==valueStr)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\trowCount++;");
			jsFileWrite.write("\n\t\t\treturn rowCount;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\treturn 0;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction fetchMasterData()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar curRowNo=tableObject.getSelectedId();");
			jsFileWrite.write("\n\tvar noOfRow= tableObject.getRowsNum();");
			jsFileWrite.write("\n\tvar noOfCol = tableObject.getColumnCount();");
			jsFileWrite.write("\n\tvar mstValueStr='~';");
			jsFileWrite.write("\n\tvar pkFieldsStr=pkFields.split(',');");
			jsFileWrite.write("\n\tvar rowId='';");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar selectQuery=mainSelectQuery;");
			jsFileWrite.write("\n\t\tvar whereCond=\" where 'x' ='x' \";");
			jsFileWrite.write("\n\t\tvar pkFieldsArray=pkFields.split(',');");
			jsFileWrite.write("\n\t\tfor(var pkFieldCnt=0;pkFieldCnt<pkFieldsArray.length;pkFieldCnt++)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\twhereCond=whereCond+' and '+pkFieldsArray[pkFieldCnt]+'=%'+pkFieldsArray[pkFieldCnt];");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\tselectQuery=selectQuery+whereCond;");
			jsFileWrite.write("\n\t\tnewExecuteQuery('test','test','jsplib/exeLoadData.jsp','n',moduleName,'master',selectQuery);");
			jsFileWrite.write("\n\t\tif(getResultData!='')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\t\tgetResultData=getResultData.replace(/~/g,',');");
			jsFileWrite.write("\n\t\t\t\tnoOfRow=tableObject.getRowsNum();");
			jsFileWrite.write("\n\t\t\t\trowId=tableObject.getRowId(noOfRow);");
			jsFileWrite.write("\n\t\t\t\tvar lastColNo=tableObject.getColumnCount()-1;");
			jsFileWrite.write("\n\t\t\t\tvar lastCellVal=tableObject.cells(selRowId,lastColNo).getValue()");
			jsFileWrite.write("\n\t\t\t\tif(lastCellVal==0)");
			jsFileWrite.write("\n\t\t\t\t{");
			jsFileWrite.write("\n\t\t\t\t\ttableObject.cells(noOfRow,lastColNo).setValue(rowId+'~U~')");
			jsFileWrite.write("\n\t\t\t\t\tvar fieldValueArray=getResultData.split(',');");
			jsFileWrite.write("\n\t\t\t\t\tvar fieldCount=0;");
			jsFileWrite.write("\n\t\t\t\t\twhile(bean[0+'*'+fieldCount])");
			jsFileWrite.write("\n\t\t\t\t\t{");
			jsFileWrite.write("\n\t\t\t\t\t\tvar columnName=bean[0+'*'+fieldCount];");
			jsFileWrite.write("\n\t\t\t\t\t\tvar columnValue=fieldValueArray[fieldCount];");
			jsFileWrite.write("\n\t\t\t\t\t\tsetValueStr(columnName,columnValue);");
			jsFileWrite.write("\n\t\t\t\t\t\ttableObject.cells(noOfRow,fieldCount).setValue(columnValue);");
			jsFileWrite.write("\n\t\t\t\t\t\tfieldCount++;");
			jsFileWrite.write("\n\t\t\t\t\t}");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction getValueStr(columnName)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar columnId=document.getElementById(columnName);");
			jsFileWrite.write("\n\tvar columnType=(columnId.type).toLowerCase();");
			jsFileWrite.write("\n\tvar columnValue='';");
			jsFileWrite.write("\n\tif(columnType=='checkbox')");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tif(columnValue.toUpperCase()=='Y')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tcolumnId.checked=true;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\telse");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tcolumnId.checked=false;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\tcolumnValue=columnId.checked;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\telse");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\tcolumnValue=columnId.value;");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\treturn columnValue;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction setValueStr(columnName,columnValue)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar columnId=document.getElementById(columnName);");
			jsFileWrite.write("\n\tvar columnType=(columnId.type).toLowerCase();");
			jsFileWrite.write("\n\tif(columnType=='checkbox')");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tif(columnValue.toUpperCase()=='Y')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tcolumnId.checked=true;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\telse");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tcolumnId.checked=false;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\telse");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tcolumnId.value=columnValue;");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\treturn true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction beforDeleteRow(gridObject,selRowId)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\taddRowId(selRowId);");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction addRowId(selRowId)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar selRowIdStr=','+selRowId+',';");
			jsFileWrite.write("\n\trowNoStr=rowNoStr.replace(selRowIdStr,'X');");
			jsFileWrite.write("\nrowNoStr=rowNoStr+selRowIdStr;");
			jsFileWrite.write("\n}");
			jsFileWrite.close();
			dataformatcoltlrPs_1.close();
			dataformatcoltlrRs_1.close();
		}
     catch(Exception e)
       {
		   jsStr="N";
           throw new Exception(" createJs Not Done ==> "+e.toString());
       }
    //System.out.println("\n End createJs = ");
	return jsStr;
   }

   public static String createJsp(String path,String crmCode,String companyCode,String formatType,String formatCode,String formatTitle,String tableName,Connection conn) throws Exception
   {
       //System.out.println("\n Start createJsp = ");
	   String jspStr="Y";
	   try
	   {
		String fileName="";
		String formId="";
		if(formatType.equals("BASE"))
		{
			formId=formatCode.toLowerCase();
		}
		else
		{
			formId=formatCode.toLowerCase()+"_"+crmCode.toLowerCase();
		}
		fileName=path+"/MAN/jspservlet/"+formId+".jsp";
		String widthQry="select sum(nvl(dfc_width,100)+50)*2 divwidth from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' ";
		widthQry=widthQry+" and nvl(dfc_crmcode,'X') =nvl('"+crmCode+"','X') and nvl(dfc_entryitem,'X')!='HI'";
		PreparedStatement widthPs= conn.prepareStatement(widthQry);
		ResultSet widthRs=widthPs.executeQuery();
		int divWidth=0;
		if(widthRs.next())
		{
			divWidth=widthRs.getInt(1);
		}
		if(divWidth>1000)
		{
			divWidth=1000;
		}
	   System.out.println(" in  createJsp ="+fileName);
		File jspFile=new File(fileName);
		FileWriter jspFileWrite=new FileWriter(jspFile);
		jspFileWrite.write("<%@page contentType=\"text/html\" pageEncoding=\"UTF-8\"%>");
		jspFileWrite.write("\n<%");
		jspFileWrite.write("\nString path=(String)session.getAttribute(\"p_path\");");
		jspFileWrite.write("\nString textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"+"\"/config/MAN/\",\""+formId+".xml\""+");");
		jspFileWrite.write("\n%>");
		jspFileWrite.write("\n<jsp:include page=\"../../jsplib/header_lib.jsp\"></jsp:include>");
		jspFileWrite.write("\n<link rel=\"stylesheet\" href=\"../../csslib/common.css\">");
		jspFileWrite.write("\n<script src=\"../js/"+formId+".js\"></script>");
		jspFileWrite.write("\n<html>");
		jspFileWrite.write("\n\t<head>");
		jspFileWrite.write("\n\t\t<meta http-equiv=\"Content-Type\" content=\"text/html; charset=iso-8859-1\">");
		jspFileWrite.write("\n\t\t<title>"+formatTitle+"</title>");
		jspFileWrite.write("\n\t</head>");
		jspFileWrite.write("\n\t<body class=\"form_bgcolor\"   onLoad=\"doOnProgramLoad()\">");
		jspFileWrite.write("\n\t\t<form name=\""+formId+"\" id=\""+formId+"\"method=\"post\" action=\"../../jsplib/commonSaveData.jsp\" accept-charset=\"UTF-8\">");
		jspFileWrite.write("\n\t\t\t<jsp:include page=\"../../jsplib/header_frm.jsp\" flush=\"false\"></jsp:include>");
		jspFileWrite.write("\n\t\t\t<div id=\"data_tabbar\" class=\"dhtmlxTabBar\" imgpath=\"../../codebase/imgs/\" oninit=\"onTabInt()\" style=\"width:100%px; height:100%;\">");
		jspFileWrite.write("\n\t\t\t\t<div id=\"dataGrid\" name=\"Data Grid\" style=\"width:100%; height:100%;\">");
		jspFileWrite.write("\n\t\t\t\t<center>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<table border=\"1px\" bordercolor=\"#B1C3BE\" class=\"for_tabledata_center\">");
		jspFileWrite.write("\n\t\t\t\t<tr class=\"for_tabledata_left\">");
		jspFileWrite.write("\n\t\t\t\t\t<td>");
		jspFileWrite.write("\n\t\t\t\t\t<label id=\"lbl_dfh_formatcode\">Format</label>");
		jspFileWrite.write("\n\t\t\t\t\t<input name=\"dfh_formatcode\" id=\"dfh_formatcode\" value=\""+formatCode+"\" type=\"text\"  class=\"smallcodechar_property\" disabled>");
		jspFileWrite.write("\n\t\t\t\t\t<input name=\"dfh_formatname\" id=\"dfh_formatname\" value=\""+formatTitle+"\" type=\"text\" class=\"nmordesc_property\" disabled>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_right\">");
		jspFileWrite.write("\n\t\t\t\t\t<input name=\"addrow\" id=\"addrow\" type=\"button\" Value=\"Add New\" class=\"for_smallbutton\" onFocus=\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\" onClick=\"addRow()\">");
		jspFileWrite.write("\n\t\t\t\t\t<input name=\"fetchdata\" id=\"fetchdata\" type=\"button\" Value=\"Fetch Data\" class=\"for_smallbutton\" onFocus=\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\" onClick=\"fetchFilterData()\">");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t<table border=\"1px\" bordercolor=\"#B1C3BE\" class=\"for_tabledata_center\">");
		jspFileWrite.write("\n\t\t\t\t<tr>");
		jspFileWrite.write("\n\t\t\t\t\t<td>");
		jspFileWrite.write("\n\t\t\t\t\t<div id=\""+tableName.toLowerCase()+"\" name=\""+tableName.toLowerCase()+"\" width=\""+divWidth+"px\" height=\"300px\" bordercolor=\"#CCCCCC\">");
		jspFileWrite.write("\n\t\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t<tr>");
		jspFileWrite.write("\n\t\t\t\t\t<td>");
		jspFileWrite.write("\n\t\t\t\t\t<div id=\""+tableName.toLowerCase()+"_PagingArea\" name=\""+tableName.toLowerCase()+"_PagingArea\" bordercolor=\"#CCCCCC\">");
		jspFileWrite.write("\n\t\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t\t</center>");
		jspFileWrite.write("\n\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t<div id=\"dataForm\" name=\"Data Form\" style=\"width:100%; height:100%; overflow:scroll;\">");
		jspFileWrite.write("\n\t\t\t\t<center>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<table class=\"for_tabledata_center\">");

		String dataformatcoltlrQry="select dfc_basecolname, dfc_basecoltitle,nvl(to_char(dfc_width),'0') dfc_width,dfc_entryitem,nvl(dfc_valfrom,'X') dfc_valfrom,NVL(dfc_alwnewval,'N') dfc_alwnewval,";
		dataformatcoltlrQry=dataformatcoltlrQry+" NVL(dfc_alwupdval,'N') dfc_alwupdval,nvl(dfc_lovcol2,'`') dfc_lovcol2,nvl(dfc_lovcol2nm,'`') dfc_lovcol2nm ";
		dataformatcoltlrQry=dataformatcoltlrQry+",nvl(dfc_lovtable,'`') dfc_lovtable from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' ";
		dataformatcoltlrQry=dataformatcoltlrQry+" and nvl(dfc_crmcode,'X') =nvl('"+crmCode+"','X') order by dfc_dispseq";

	  // System.out.println(" in  createJsp dataformatcoltlrQry="+dataformatcoltlrQry);
		PreparedStatement dataformatcoltlrPs= conn.prepareStatement(dataformatcoltlrQry);
		ResultSet dataformatcoltlrRs=dataformatcoltlrPs.executeQuery();
		while(dataformatcoltlrRs.next())
		{
		    String dfc_basecolname_1=dataformatcoltlrRs.getString(1);
		    String dfc_basecolname="mst"+dfc_basecolname_1.toLowerCase();

//	   System.out.println(" dfc_basecolname="+dfc_basecolname);

			String dfc_basecoltitle=dataformatcoltlrRs.getString(2);
			String dfc_width=dataformatcoltlrRs.getString(3)+"";
			String dfc_entryitem=dataformatcoltlrRs.getString(4);
			String dfc_valfrom=dataformatcoltlrRs.getString(5);
			String dfc_alwnewval=dataformatcoltlrRs.getString(6).toLowerCase();
			String dfc_alwupdval=dataformatcoltlrRs.getString(7).toLowerCase();
			String dfc_lovcol2=dataformatcoltlrRs.getString(8).toLowerCase();
			String dfc_lovcol2nm=dataformatcoltlrRs.getString(9).toLowerCase();
			String dfc_lovtable=dataformatcoltlrRs.getString(10).toLowerCase();

			jspFileWrite.write("\n\t\t\t\t<tr>");
			jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_right\">");
			String lblStr="";
			if(dfc_entryitem.equals("HI"))
			{
				lblStr="";
			}
			else
			{
				lblStr="\n\t\t\t\t\t\t<label id=\""+"lbl_"+dfc_basecolname+"\">"+dfc_basecoltitle+"</label>";
			}
			jspFileWrite.write(lblStr);
			jspFileWrite.write("\n\t\t\t\t\t</td>");

			String itemStr="";
			String endTag="";
			if(dfc_entryitem.equals("LI"))
			{
				jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
				itemStr="\n\t\t\t\t\t\t<select name=\""+dfc_basecolname+"\" id=\""+dfc_basecolname+"\"" ;
				endTag="\n\t\t\t\t\t\t</select>";
			}
			else if(dfc_entryitem.equals("TI"))
			{
				jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
				itemStr="\n\t\t\t\t\t\t<input type=\"text\" name=\""+dfc_basecolname+"\" id=\""+dfc_basecolname+"\"" ;
				endTag="\n>";
			}
			else if(dfc_entryitem.equals("CB"))
			{
				jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
				itemStr="\n\t\t\t\t\t\t<input type=\"checkbox\" name=\""+dfc_basecolname+"\" id=\""+dfc_basecolname+"\"" ;
				endTag=">";
			}
			else if(dfc_entryitem.equals("TA"))
			{
				jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
				itemStr="\n\t\t\t\t\t\t<textarea cols=\"50\" rows=\"3\" name=\""+dfc_basecolname+"\" id=\""+dfc_basecolname+"\"" ;
				endTag="\n\t\t\t\t\t\t</textarea>";
			}
			else if(dfc_entryitem.equals("HI"))
			{
				jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
				itemStr="\n\t\t\t\t\t\t<input type=\"hidden\" name=\""+dfc_basecolname+"\" id=\""+dfc_basecolname+"\"" ;
			    endTag=">";
			}

			if(dfc_alwnewval.equals("N") && dfc_alwupdval.equals("N"))
			{
				itemStr=itemStr+" disabled ";
			}
			else
			{
				itemStr=itemStr+" onFocus="+"\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\"";
			}
			if(dfc_entryitem.equals("LI"))
			{
				itemStr=itemStr+"> class=\"nmordesc_property\"";
			}
			else
			{
				itemStr=itemStr+" class=\"nmordesc_property\"";
			}
			if(dfc_valfrom.equals("L"))
			{
				String dataformatvaltlrQry="select dfv_value,dfv_title from dataformatvaltlr ";
				dataformatvaltlrQry=dataformatvaltlrQry+" where nvl(dfv_crmcode,'X')=nvl('"+crmCode+"','X') and dfv_formatcode='"+formatCode;
				dataformatvaltlrQry=dataformatvaltlrQry+"' and dfv_basecolname='"+dfc_basecolname_1+"'";
	   //System.out.println(" dataformatvaltlrQry="+dataformatvaltlrQry);
				PreparedStatement  dataformatvaltlrQryPs= conn.prepareStatement(dataformatvaltlrQry);
				ResultSet dataformatvaltlrQryRs=dataformatvaltlrQryPs.executeQuery();
				while(dataformatvaltlrQryRs.next())
				{
	   //System.out.println(" dataformatvaltlrQry="+dataformatvaltlrQry);
					itemStr=itemStr+"\n\t\t\t\t\t\t<option value=\""+dataformatvaltlrQryRs.getString(1)+"\">"+ dataformatvaltlrQryRs.getString(2)+"</option>";
				}
				dataformatvaltlrQryPs.close();
				dataformatvaltlrQryRs.close();
			}
			itemStr=itemStr+endTag;
			jspFileWrite.write(itemStr);
			jspFileWrite.write("\n\t\t\t\t\t</td>");
			jspFileWrite.write("\n\t\t\t\t</tr>");
			if(!dfc_lovcol2.equals("`"))
			{
				if(!tableName.toLowerCase().equals(dfc_lovtable))
				{
					jspFileWrite.write("\n\t\t\t\t<tr>");
					jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_right\">");
					jspFileWrite.write("\n\t\t\t\t\t\t<label id=\""+"lbl_mst"+dfc_lovcol2+"\">"+dfc_lovcol2nm+"</label>");
					jspFileWrite.write("\n\t\t\t\t\t</td>");
					jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_left\">");
					jspFileWrite.write("\n\t\t\t\t\t\t<input type=\"text\" name=\"mst"+dfc_lovcol2+"\" id=\"mst"+dfc_lovcol2+"\" class=\"nmordesc_property\" disabled>");
					jspFileWrite.write("\n\t\t\t\t\t</td>");
					jspFileWrite.write("\n\t\t\t\t</tr>");
				}
			}
		}
		jspFileWrite.write("\n\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t</center>");
		jspFileWrite.write("\n\t\t\t</div>");
		jspFileWrite.write("\n\t\t</div>");
		jspFileWrite.write("\n\t\t\t<jsp:include page=\"../../jsplib/footer_frm.jsp\" flush=\"false\"></jsp:include>");
		jspFileWrite.write("\n\t\t<table id=\"hidden_tab\" name=\"hidden_tab\">");
		jspFileWrite.write("\n\t\t</table>");
		jspFileWrite.write("\n\t\t</form>");
		jspFileWrite.write("\n\t</body>");
		jspFileWrite.write("\n\t</html>");
		jspFileWrite.close();
		dataformatcoltlrPs.close();
		dataformatcoltlrRs.close();
		}
     catch(Exception e)
       {
		   jspStr="N";
           throw new Exception(" createJsp Not Done ==> "+e.toString());
       }
     //System.out.println("\n End createJsp = ");
	 return jspStr;

   }

   public static String createXml(String path,String crmCode,String companyCode,String formatType,String formatCode,String formatTitle,String tableName,Connection conn) throws Exception
   {
     //System.out.println("\n Start createXml = ");
	String xmlStr="Y";
	try
	{
		String fileName=path+"/config/MAN/";
		String formId="";
		if(formatType.equals("BASE"))
		{
			formId=formatCode.toLowerCase();
		}
		else
		{
			formId=formatCode.toLowerCase()+"_"+crmCode.toLowerCase();
		}
		fileName=fileName+formId+".xml";
		File xmlFile=new File(fileName);
		FileWriter xmlFileWrite=new FileWriter(xmlFile);

		String columnCountQry="select count(1) cnt from dataformatcoltlr where dfc_formatcode ='"+formatCode;
		columnCountQry=columnCountQry+"' and nvl(dfc_crmcode,'X')=nvl('"+crmCode+"','X')";

	   	//System.out.println(" in  createXml columnCountQry="+columnCountQry);

		PreparedStatement  columnCountQryPs= conn.prepareStatement(columnCountQry);
		ResultSet columnCountQryRs=columnCountQryPs.executeQuery();


		int cnt=0;
		if(columnCountQryRs.next())
		{
			cnt=columnCountQryRs.getInt(1);
		}
		columnCountQryPs.close();
		columnCountQryRs.close();
	   	System.out.println(" in  createXml cnt="+cnt);

		String dataformathdrQry="select lower(nvl(dfh_alwdel,'n')) dfh_alwdel,nvl(dfh_delrule,'select 0 from dual') dfh_delrule from dataformathdr where dfh_formatcode ='"+formatCode;
		dataformathdrQry=dataformathdrQry+"' and nvl(dfh_crmcode,'X')=nvl('"+crmCode+"','X') ";

		PreparedStatement  dataformathdrQryPs_1= conn.prepareStatement(dataformathdrQry);
		ResultSet dataformathdrQryRs_1=dataformathdrQryPs_1.executeQuery();
		String dfh_alwdel="n";
		String dfh_delrule="select 0 from dual";
		if(dataformathdrQryRs_1.next())
		{
			dfh_alwdel=dataformathdrQryRs_1.getString(1);
			dfh_delrule=dataformathdrQryRs_1.getString(2);
		}
		String dataformatcoltlrQry="select dfc_basecolname from dataformatcoltlr where dfc_formatcode ='"+formatCode;
		dataformatcoltlrQry=dataformatcoltlrQry+"' and nvl(dfc_crmcode,'X')=nvl('"+crmCode+"','X') and nvl(dfc_partofpk,'N')='Y' order by dfc_dispseq";
//	   	System.out.println(" in  createXml dataformatcoltlrQry="+dataformatcoltlrQry);

		PreparedStatement  dataformatcoltlrQryPs_1= conn.prepareStatement(dataformatcoltlrQry);
		ResultSet dataformatcoltlrQryRs_1=dataformatcoltlrQryPs_1.executeQuery();

		String pkList="X";
		while(dataformatcoltlrQryRs_1.next())
		{
			if(pkList.equals("X"))
			{
				pkList=dataformatcoltlrQryRs_1.getString(1).toLowerCase();
			}
			else
			{
				pkList=pkList+","+dataformatcoltlrQryRs_1.getString(1).toLowerCase();
			}
		}
		dataformatcoltlrQryPs_1.close();
		dataformatcoltlrQryRs_1.close();
		xmlFileWrite.write("<?xml version=\"1.0\" encoding=\"iso-8859-1\"?>");
		xmlFileWrite.write("\n<form>");
		xmlFileWrite.write("\n\t<framework_version>1</framework_version>");
		xmlFileWrite.write("\n\t<tree>`</tree>");
		xmlFileWrite.write("\n\t<title>"+formatTitle+"</title>");
		int dispSeqCnt=cnt;
		for(int i=1;i<=2;i++)
		{
			String tableType="";
			String saveReq="";
			String dataBase="";
			String dispWidth="";
			String columnPre="";
			if(i==1)
			{
				tableType="master";
				dataBase="n";
				saveReq="n";
				dispWidth="`";
				columnPre="mst";
			}
			else
			{
				tableType="detail";
				dataBase="y";
				saveReq="y";
				columnPre="";
				dispWidth="150";
			}
			xmlFileWrite.write("\n\t<table id=\""+columnPre+tableName.toLowerCase()+"\">");
			xmlFileWrite.write("\n\t<type>"+tableType.toLowerCase()+"</type>");
			xmlFileWrite.write("\n\t<query>`</query>");
			xmlFileWrite.write("\n\t<database_block>"+dataBase+"</database_block>");
			if(i==1)
			{
				xmlFileWrite.write("\n\t<primary_key_fields>`</primary_key_fields>");
			}
			else
			{
				xmlFileWrite.write("\n\t<primary_key_fields>"+pkList+"</primary_key_fields>");
			}
			xmlFileWrite.write("\n\t<foreign_key_fields>`</foreign_key_fields>");
			xmlFileWrite.write("\n\t<autoAddNewRow>n</autoAddNewRow>");
			if(i==1)
			{
				xmlFileWrite.write("\n\t<deleteAllow>n</deleteAllow>");
				xmlFileWrite.write("\n\t<deleteValidateQuery>select 0 from dual</deleteValidateQuery>");
			}
			else
			{
				xmlFileWrite.write("\n\t<deleteAllow>"+dfh_alwdel+"</deleteAllow>");
				xmlFileWrite.write("\n\t<deleteValidateQuery>"+dfh_delrule+"</deleteValidateQuery>");
			}
			xmlFileWrite.write("\n\t<modifyValidateQuery>select 0 from dual</modifyValidateQuery>");
			xmlFileWrite.write("\n\t<exportDataToPdf>y</exportDataToPdf>");
			xmlFileWrite.write("\n\t<exportDataToExcel>y</exportDataToExcel>");
			xmlFileWrite.write("\n\t<attachFilter>y</attachFilter>");
			xmlFileWrite.write("\n\t<attachSearch>n</attachSearch>");
			xmlFileWrite.write("\n\t<enablePaging>y</enablePaging>");

			xmlFileWrite.write("\n\t<fields>");

			dataformatcoltlrQry="select dfc_basecolname, dfc_basecoltitle,nvl(dfc_crmcolhdorno,'`') dfc_crmcolhdorno,";
			dataformatcoltlrQry=dataformatcoltlrQry+"decode(dfc_datatype,'C','varchar2',decode(dfc_datatype,'D','date','number'))  ";
			dataformatcoltlrQry=dataformatcoltlrQry+" dfc_datatype,nvl(dfc_width,0) dfc_width, nvl(dfc_partofpk,'`') dfc_partofpk,dfc_entryitem,";
			dataformatcoltlrQry=dataformatcoltlrQry+" dfc_dispseq, nvl(to_char(dfc_minwidth),'`') dfc_minwidth,";
			dataformatcoltlrQry=dataformatcoltlrQry+"nvl(to_char(dfc_maxwidth),'`') dfc_maxwidth,nvl(to_char(dfc_minval),'`') dfc_minval,";
			dataformatcoltlrQry=dataformatcoltlrQry+"nvl(to_char(dfc_maxval),'`') dfc_maxval,";
			dataformatcoltlrQry=dataformatcoltlrQry+" decode(dfc_blnkalw,'N','Y','N') dfc_blnkalw,";
			dataformatcoltlrQry=dataformatcoltlrQry+" nvl(dfc_isacodefld,'`') dfc_isacodefld, dfc_alwnewval, dfc_alwupdval,nvl(dfc_case,'`') dfc_case,";
			dataformatcoltlrQry=dataformatcoltlrQry+" nvl(dfc_othvalref,'`') dfc_othvalref, nvl(dfc_lovtable,'`') dfc_lovtable, nvl(dfc_lovcol1,'`') dfc_lovcol1, ";
			dataformatcoltlrQry=dataformatcoltlrQry+" nvl(dfc_lovcol2,'`') dfc_lovcol2,nvl(dfc_lovcol1nm,'`') dfc_lovcol1nm,";
			dataformatcoltlrQry=dataformatcoltlrQry+"  nvl(dfc_lovcol2nm,'`') dfc_lovcol2nm,nvl(dfc_valfrom,'`') dfc_valfrom,";
			dataformatcoltlrQry=dataformatcoltlrQry+"  nvl(dfc_table,'`') dfc_table,nvl(dfc_valcol,'`') dfc_valcol,nvl(dfc_dispcol,'`') dfc_dispcol";
			dataformatcoltlrQry=dataformatcoltlrQry+" from dataformatcoltlr where dfc_formatcode ='"+formatCode+"'";
			dataformatcoltlrQry=dataformatcoltlrQry+" and nvl(dfc_crmcode,'X') =nvl('"+crmCode+"','X')";

			if(tableType=="detail")
			{
				dispSeqCnt++;
				dataformatcoltlrQry=dataformatcoltlrQry+" union select '"+tableName.toLowerCase()+"' dfc_basecolname,'"+tableName.toLowerCase();
				dataformatcoltlrQry=dataformatcoltlrQry+"' dfc_basecoltitle,'`' dfc_crmcolhdorno,";
				dataformatcoltlrQry=dataformatcoltlrQry+" 'varchar2' dfc_datatype,0 dfc_width,'`' dfc_partofpk,'HI' dfc_entryitem,"+dispSeqCnt;
				dataformatcoltlrQry=dataformatcoltlrQry+" dfc_dispseq, '`' dfc_minwidth,'`' dfc_maxwidth,'`' dfc_minval,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_maxval,'`' dfc_blnkalw,'`' dfc_isacodefld,'`' dfc_alwnewval,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_alwupdval,'m' dfc_case,'`' dfc_othvalref, '`' dfc_lovtable, '`' dfc_lovcol1, ";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_lovcol2,'`' dfc_lovcol1nm,'`' dfc_lovcol2nm,'`' dfc_valfrom,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_table,'`' dfc_valcol,'`' dfc_dispcol";
				dataformatcoltlrQry=dataformatcoltlrQry+" from dual ";

				dispSeqCnt++;
				dataformatcoltlrQry=dataformatcoltlrQry+" union select '"+tableName.toLowerCase()+"' dfc_basecolname,'"+tableName.toLowerCase();
				dataformatcoltlrQry=dataformatcoltlrQry+"' dfc_basecoltitle,'`' dfc_crmcolhdorno,";
				dataformatcoltlrQry=dataformatcoltlrQry+" 'varchar2' dfc_datatype,0 dfc_width,'`' dfc_partofpk,'HI' dfc_entryitem,"+dispSeqCnt;
				dataformatcoltlrQry=dataformatcoltlrQry+" dfc_dispseq, '`' dfc_minwidth,'`' dfc_maxwidth,'`' dfc_minval,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_maxval,'`' dfc_blnkalw,'`' dfc_isacodefld,'`' dfc_alwnewval,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_alwupdval,'m' dfc_case,'`' dfc_othvalref, '`' dfc_lovtable, '`' dfc_lovcol1, ";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_lovcol2,'`' dfc_lovcol1nm,'`' dfc_lovcol2nm,'`' dfc_valfrom,";
				dataformatcoltlrQry=dataformatcoltlrQry+" '`' dfc_table,'`' dfc_valcol,'`' dfc_dispcol";
				dataformatcoltlrQry=dataformatcoltlrQry+" from dual";
			}
			dataformatcoltlrQry=dataformatcoltlrQry+" order by dfc_dispseq";

	   	//System.out.println(" in  createXml dataformatcoltlrQry 2="+dataformatcoltlrQry);

			PreparedStatement dataformatcoltlrPs= conn.prepareStatement(dataformatcoltlrQry);
			ResultSet dataformatcoltlrRs=dataformatcoltlrPs.executeQuery();
			String column_type="ed";
			while(dataformatcoltlrRs.next())
			{
				if(i==1)
				{
					tableType="master";
					dataBase="n";
					saveReq="n";
					dispWidth="`";
					columnPre="mst";

				}
				else
				{
					tableType="detail";
					dataBase="y";
					saveReq="y";
					columnPre="";
					dispWidth="150";
					column_type="ed";
				}
				String dfc_basecolname=columnPre+dataformatcoltlrRs.getString(1).toLowerCase();
				String dfc_basecoltitle=dataformatcoltlrRs.getString(2);
				String dfc_crmcolhdorno=dataformatcoltlrRs.getString(3);
				String dfc_datatype=dataformatcoltlrRs.getString(4).toLowerCase();
				int dfc_width=dataformatcoltlrRs.getInt(5);
				String dfc_partofpk=dataformatcoltlrRs.getString(6);
				String dfc_entryitem=dataformatcoltlrRs.getString(7);
				String dfc_dispseq=dataformatcoltlrRs.getInt(8)+"";
				String dfc_minwidth=dataformatcoltlrRs.getString(9);
				String dfc_maxwidth=dataformatcoltlrRs.getString(10);
				String dfc_minval=dataformatcoltlrRs.getString(11);
				String dfc_maxval=dataformatcoltlrRs.getString(12);
				String dfc_blnkalw=dataformatcoltlrRs.getString(13).toLowerCase();
				String dfc_isacodefld=dataformatcoltlrRs.getString(14).toLowerCase();
				String dfc_alwnewval=dataformatcoltlrRs.getString(15).toLowerCase();
				String dfc_alwupdval=dataformatcoltlrRs.getString(16).toLowerCase();
				String dfc_case=dataformatcoltlrRs.getString(17).toLowerCase();
				String dfc_othvalref=dataformatcoltlrRs.getString(18);
				String dfc_lovtable=dataformatcoltlrRs.getString(19);
				String dfc_lovcol1=dataformatcoltlrRs.getString(20).toLowerCase();
				String dfc_lovcol2=dataformatcoltlrRs.getString(21).toLowerCase();
				String dfc_lovcol1nm=dataformatcoltlrRs.getString(22);
				String dfc_lovcol2nm=dataformatcoltlrRs.getString(23);
				String dfc_valfrom=dataformatcoltlrRs.getString(24);
				String dfc_table=dataformatcoltlrRs.getString(25).toLowerCase();
				String dfc_valcol=dataformatcoltlrRs.getString(26).toLowerCase();
				String dfc_dispcol=dataformatcoltlrRs.getString(27).toLowerCase();

				String combo_value_prompts="`";
				if(dfc_valfrom.equals("L"))
				{
					column_type="coro";
					String dataformatvaltlrQry="select dfv_value,dfv_title from dataformatvaltlr ";
					dataformatvaltlrQry=dataformatvaltlrQry+" where nvl(dfv_crmcode,'X')=nvl('"+crmCode+"','X') and dfv_formatcode='"+formatCode;
					dataformatvaltlrQry=dataformatvaltlrQry+"' and dfv_basecolname='"+dfc_basecolname.toUpperCase()+"'";
				   System.out.println(" dataformatvaltlrQry="+dataformatvaltlrQry);
					PreparedStatement  dataformatvaltlrQryPs= conn.prepareStatement(dataformatvaltlrQry);
					ResultSet dataformatvaltlrQryRs=dataformatvaltlrQryPs.executeQuery();
					while(dataformatvaltlrQryRs.next())
					{
					   //System.out.println(" dataformatvaltlrQry="+dataformatvaltlrQry);
					   if(combo_value_prompts.equals("`"))
					   {
						   combo_value_prompts=dataformatvaltlrQryRs.getString(1)+"~"+ dataformatvaltlrQryRs.getString(2);
					   }
					   else
					   {
						combo_value_prompts=combo_value_prompts+"#"+dataformatvaltlrQryRs.getString(1)+"~"+ dataformatvaltlrQryRs.getString(2)+"#";
					   }
					}
					dataformatvaltlrQryPs.close();
					dataformatvaltlrQryRs.close();
				}
//	   	System.out.println(tableType+" in  createXml tableCnt="+rowCnt+"==="+dispSeqCnt+"= dfc_basecolname "+dfc_basecolname);
//	   	System.out.println(" in  createXml dfc_basecolname "+dfc_basecolname+" tableName="+tableName+"==dfc_lovtable=="+dfc_lovtable);

				if(dfc_basecolname.equals(tableName.toLowerCase()))
				{
						dataBase="n";
						saveReq="n";
						dispWidth="0";
				}
				else
				{
					if(dfc_width<=50)
					{
						dispWidth="150";
					}
					else
					{
						dispWidth="250";
					}
				}
				if(dfc_entryitem.equals("HI"))
				{
					dispWidth="0";
					column_type="ro";
				}
				String lovName="`";
				String columnMapList="`";
				String lovReqd="n";
				String lovQueryId="`";
				String fieldQueryStr="`";
				String fieldQueryMapStr="`";
				String reqIntbl="n";
				int flieldCount=1;
				if(pkList.indexOf(dfc_basecolname)==-1)
				{
					reqIntbl="y";
				}
				if(!dfc_lovtable.equals("`"))
				{
						lovName="LOV";
						columnMapList=dfc_basecolname+","+columnPre+dfc_lovcol2;
						lovQueryId=dfc_lovtable.toLowerCase()+dfc_lovcol1+dfc_lovcol2;
						lovReqd="y";
						String lovTableName=dfc_lovtable;
						String lovColumnName=dfc_lovcol1+","+dfc_lovcol2;
						String lovColumnTitle=dfc_lovcol1nm+","+dfc_lovcol2nm;
						//System.out.println("\n before writeInLovXml = ");
						writeInLovXml(path,lovQueryId,lovTableName,lovColumnName,lovColumnTitle);
						//System.out.println("\n after writeInLovXml = ");
					if(!dfc_lovtable.equals(tableName))
					{
						if(reqIntbl.equals("y"))
						{
							fieldQueryStr="select "+dfc_lovcol2+" col1 from "+lovTableName+" where "+dfc_lovcol1+"= %"+dfc_basecolname;
							fieldQueryMapStr=columnPre+dfc_lovcol2;
						}
						flieldCount=2;
					}
				}
				for(int j=1;j<=flieldCount;j++)
				{
					if(j==2)
					{
						dfc_basecolname=columnPre+dfc_lovcol2;
						fieldQueryStr="`";
						fieldQueryMapStr="`";
						dfc_basecoltitle=dfc_lovcol2nm;
						dataBase="n";
						lovName="`";
						lovQueryId="`";
						columnMapList="`";
						lovReqd="`";
						reqIntbl="`";
						saveReq="n";
						column_type="ro";
					}
					xmlFileWrite.write("\n\t\t<field id=\""+dfc_basecolname+"\">");
					xmlFileWrite.write("\n\t\t\t<fieldquery>"+fieldQueryStr+"</fieldquery>");
					xmlFileWrite.write("\n\t\t\t<fieldquery_map>"+fieldQueryMapStr+"</fieldquery_map>");
					String seleQry="`";
					if(!dfc_table.equals("`") && dfc_entryitem.equals("LI") && dfc_valfrom.equals("T"))
					{
						seleQry="select "+dfc_valcol+","+dfc_dispcol+ " from "+dfc_table+" order by "+dfc_dispcol;
					}
					xmlFileWrite.write("\n\t\t\t<populateQuery>"+seleQry+"</populateQuery>");
					xmlFileWrite.write("\n\t\t\t<mapToField>`</mapToField>");
					xmlFileWrite.write("\n\t\t\t<divObject>`</divObject>");
					xmlFileWrite.write("\n\t\t\t<prompt_id>"+"lbl_"+dfc_basecolname+"</prompt_id>");
					xmlFileWrite.write("\n\t\t\t<prompt>"+dfc_basecoltitle+"</prompt>");
					xmlFileWrite.write("\n\t\t\t<localePromptId>`</localePromptId>");
					xmlFileWrite.write("\n\t\t\t<database>"+dataBase+"</database>");
					xmlFileWrite.write("\n\t\t\t<column_nm>"+dfc_basecolname+"</column_nm>");
					xmlFileWrite.write("\n\t\t\t<datatype>"+dfc_datatype+"</datatype>");
					xmlFileWrite.write("\n\t\t\t<justify>l</justify>");
					xmlFileWrite.write("\n\t\t\t<case_restriction>"+dfc_case+"</case_restriction>");
					xmlFileWrite.write("\n\t\t\t<enabled>y</enabled>");
					xmlFileWrite.write("\n\t\t\t<visible>y</visible>");
					xmlFileWrite.write("\n\t\t\t<min_length>"+dfc_minwidth+"</min_length>");
					xmlFileWrite.write("\n\t\t\t<max_length>"+dfc_maxwidth+"</max_length>");
					xmlFileWrite.write("\n\t\t\t<lowest_value>"+dfc_minval+"</lowest_value>");
					xmlFileWrite.write("\n\t\t\t<highest_value>"+dfc_maxval+"</highest_value>");
					xmlFileWrite.write("\n\t\t\t<required>"+dfc_blnkalw+"</required>");
					if(dfc_datatype.equals("date"))
					{
						xmlFileWrite.write("\n\t\t\t<format_mask>dd/mm/yyyy</format_mask>");
					}
					else
					{
						xmlFileWrite.write("\n\t\t\t<format_mask>`</format_mask>");
					}
					if(dfc_basecolname.indexOf("_status")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<initial_value>A</initial_value>");
					}
					else
					{
						xmlFileWrite.write("\n\t\t\t<initial_value>`</initial_value>");
					}
					if(dfc_datatype.equals("date"))
					{
						dfc_isacodefld="n";
					}
					xmlFileWrite.write("\n\t\t\t<isa_code_field>"+dfc_isacodefld+"</isa_code_field>");
					xmlFileWrite.write("\n\t\t\t<not_allowed_char>`</not_allowed_char>");
					xmlFileWrite.write("\n\t\t\t<lovname>"+lovName+"</lovname>");
					xmlFileWrite.write("\n\t\t\t<lovqry>"+lovQueryId+"</lovqry>");
					xmlFileWrite.write("\n\t\t\t<column_mapping>"+columnMapList+"</column_mapping>");
					xmlFileWrite.write("\n\t\t\t<lovreqd>"+lovReqd+"</lovreqd>");
					xmlFileWrite.write("\n\t\t\t<required_in_table>"+reqIntbl+"</required_in_table>");
					xmlFileWrite.write("\n\t\t\t<column_type>"+column_type+"</column_type>");
					xmlFileWrite.write("\n\t\t\t<combo_value_prompts>"+combo_value_prompts+"</combo_value_prompts>");
					xmlFileWrite.write("\n\t\t\t<display_width>"+dispWidth+"</display_width>");
					xmlFileWrite.write("\n\t\t\t<save_required>"+saveReq+"</save_required>");

					if(dfc_basecolname.indexOf("_entdt")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>entrydate</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_authdt")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>entrydate</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_entby")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>entryby</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_authby")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>entryby</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("company")==0)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>company</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_company")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>company</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_comcd")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>company</copy_value_from>");
					}
					else if(dfc_basecolname.indexOf("_com_code")!=-1)
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>company</copy_value_from>");
					}
					else
					{
						xmlFileWrite.write("\n\t\t\t<copy_value_from>`</copy_value_from>");
					}
					xmlFileWrite.write("\n\t\t\t<hint>"+dfc_basecoltitle+"</hint>");
					xmlFileWrite.write("\n\t\t</field>");
				}
			}
			xmlFileWrite.write("\n\t\t</fields>");
			xmlFileWrite.write("\n</table>");
			dataformatcoltlrPs.close();
			dataformatcoltlrRs.close();
		}
		xmlFileWrite.write("\n</form>");
		xmlFileWrite.close();
		dataformatcoltlrQryPs_1.close();
		dataformatcoltlrQryRs_1.close();
 		String program_mst_genQuery="select count(1) from program_mst_gen where prgh_code='"+formId.toUpperCase()+"'";
		PreparedStatement program_mst_genQueryPs= conn.prepareStatement(program_mst_genQuery);

		//System.out.println(" in  createXml program_mst_genQuery ="+program_mst_genQuery);

		ResultSet program_mst_genQueryRs=program_mst_genQueryPs.executeQuery();

 		String program_mst_genUpdIns="";
 		if(program_mst_genQueryRs.next())
 		{
			int prgCnt=program_mst_genQueryRs.getInt(1);
			System.out.println(" prgCnt "+prgCnt);
			if(prgCnt>0)
			{
				program_mst_genUpdIns="update program_mst_gen set prgh_title=('"+formatTitle+"')";
				program_mst_genUpdIns=program_mst_genUpdIns+",prgh_desc=initcap('"+formatTitle+"')";
				program_mst_genUpdIns=program_mst_genUpdIns+",prgh_progfilename='"+formId+".jsp'";
				program_mst_genUpdIns=program_mst_genUpdIns+" where prgh_code='"+formId.toUpperCase()+"'";
			}
			else
			{
				program_mst_genUpdIns="insert into program_mst_gen (prgh_type,prgh_module,prgh_code,prgh_title,prgh_desc,";
				program_mst_genUpdIns=program_mst_genUpdIns+"prgh_progfilename,prgh_entby,prgh_entdt,";
				program_mst_genUpdIns=program_mst_genUpdIns+"prgh_authby,prgh_authdt,prgh_status )";
				program_mst_genUpdIns=program_mst_genUpdIns+"values('P','MAN','"+formId.toUpperCase()+"',initcap('"+formatTitle+"'),";
				program_mst_genUpdIns=program_mst_genUpdIns+"initcap('"+formatTitle+"'),'";
				program_mst_genUpdIns=program_mst_genUpdIns+formId+".jsp',";
				program_mst_genUpdIns=program_mst_genUpdIns+"'LIST',trunc(sysdate),'LIST',trunc(sysdate),'A')";
			}
		}
		System.out.println(" in  createXml program_mst_genUpdIns ="+program_mst_genUpdIns);
		PreparedStatement program_mst_genUpdInsPs= conn.prepareStatement(program_mst_genUpdIns);
		program_mst_genUpdInsPs.executeUpdate();
		program_mst_genUpdInsPs.close();
		program_mst_genQueryRs.close();
		conn.commit();
		}
     catch(Exception e)
       {
		   xmlStr="N";
           throw new Exception(" createXml Not Done ==> "+e.toString());
       }
    //System.out.println("\n End createXml = ");
	return xmlStr;
   }

   public static String writeInLovXml(String path,String lovQueryId,String lovTableName,String lovColumnName,String lovColumnTitle) throws Exception
   {
	   String alertLovXmlStr="N";
	   try
	   {
		//System.out.println(" in  writeInLovXml ="+path);
		   String xmlFile=path+"config/LOV/LOV.xml";
	//	System.out.println(" in  xmlFile="+xmlFile);
		   String selectQry="select "+lovColumnName+" from "+lovTableName+" order by "+lovColumnName;

		   File xmlFileObj = new File(xmlFile);
		   DocumentBuilderFactory documentFactory = DocumentBuilderFactory.newInstance();
		   DocumentBuilder documentBuilder = documentFactory.newDocumentBuilder();
		   Document doc = documentBuilder.parse(xmlFileObj);

		   doc.getDocumentElement().normalize();
		   NodeList nodeList = doc.getElementsByTagName("lovquery");
		   int flag=0;
		   for (int temp = 0; temp < nodeList.getLength(); temp++)
		   {
				Node node = nodeList.item(temp);

//				System.out.println("\nElement type :" + node.getNodeName());

				if (node.getNodeType() == Node.ELEMENT_NODE)
				{
					Element lov = (Element) node;

//					System.out.println(lov.getAttribute("id")+" Root element :"+ doc.getDocumentElement().getNodeName()+" lovQueryId "+lovQueryId);
					if(lov.getAttribute("id").equals(lovQueryId))
					{
						lov.getElementsByTagName("query").item(0).setTextContent(selectQry);
						lov.getElementsByTagName("colhead").item(0).setTextContent(lovColumnTitle);
						flag=1;
						break;
//						System.out.println(lov.getAttribute("id")+" Root element :"+ doc.getDocumentElement().getNodeName()+" lovQueryId "+lovQueryId);
					}
				}
			}
		if(flag==0)
		{
			Element lov = doc.getDocumentElement();

			Element row = doc.createElement("lovquery");
			row.setAttribute("id",lovQueryId);
			lov.appendChild(row);

			Element node = doc.createElement("query");
			node.appendChild(doc.createTextNode(selectQry));
			row.appendChild(node);

			node = doc.createElement("colhead");
			node.appendChild(doc.createTextNode(lovColumnTitle));
			row.appendChild(node);

			node = doc.createElement("colwidth");
			node.appendChild(doc.createTextNode("100,300"));
			row.appendChild(node);

			node = doc.createElement("colalign");
			node.appendChild(doc.createTextNode("left,left"));
			row.appendChild(node);
	    }
		DOMSource domSource = new DOMSource(doc);
		TransformerFactory tf = TransformerFactory.newInstance();
		Transformer transformer = tf.newTransformer();
		transformer.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "no");
		transformer.setOutputProperty(OutputKeys.METHOD, "xml");
		transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
		StreamResult sr = new StreamResult(xmlFileObj);
		transformer.transform(domSource, sr);
   }
  catch(Exception e)
       {
		   alertLovXmlStr="N";
           throw new Exception(" alterLovXml Not Done ==> "+e.toString());
       }

   return alertLovXmlStr;

   }

}