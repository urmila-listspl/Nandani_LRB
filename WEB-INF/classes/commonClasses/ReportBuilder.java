package commonClasses;
import java.sql.*;
import java.io.*;
public class ReportBuilder
{
   public static String rptCode="";
   public static String bandName="";
   public static String rptHeaderString = "";
   public static String rptQueryString = "";
   public static String rptParamString = "";
   public static String rptBandString = "";
   public static String rptColString="";
   public static String values = "";
   public static Connection cn=null;
   public static String path="";
   public static String sid="";
   public static String fieldName="";
   public static String retstr="";
   public static int staticText=1;
   public static int textFieldCnt=1;
   public static int lineCnt=1;
   public static int leftMargin=10;
   public static int rightMargin=10;
   // public static String p_lovflg="";
   //public static String updtQueryString="";

   static String dbrowvalArray[];
   static String dbcolvalArray[];
   static String dbcolnmArray[];
   static String dbcolnmaliasArray[];
   static String dbvalstr;
   static String colnames=new String();
   static int pagewidth;
   static String reporttitle;
   static String company_name="";
   static String module_name;
   static String fontName;
   static int fontSize=10;
   static File fn=null;
   static FileWriter fw=null;

   public static String fetchReport(String module,String reportCode,Connection conn,String spath,String Sessionid)
//   public static void fetchQuery()throws Exception
   {
	   //System.out.println("***************************** In Report Builder ************************* ");
       String fnm="";
       try
       {
            cn=conn;
            path=spath;
            sid=Sessionid;
            rptCode=reportCode;
            module_name=module;
			retstr = createXML();
			return retstr;
       }
       catch(Exception e)
       {
           System.out.println("fetch query not done "+e.toString());
           e.printStackTrace();
       }
       return retstr;
   }

   public static String createXML()
   {
	   //System.out.println("in createxml========="+rptCode);

      	  String fname = path+"REPORT//"+module_name+"//"+rptCode+".jrxml";
      	  String xmlname=rptCode+".jrxml";
          try
          {
             fn = new File(fname);
             boolean ifpresent = fn.exists();
             boolean ifdeleted;
             while(ifpresent)
             {
                 ifdeleted = fn.delete();
                 if(!ifdeleted)
                 {
                     ifpresent = fn.exists();
                 }
                 else
                 {
                     break;
                 }
             }
            // File fn1 = new File(fname);
             fw=new FileWriter(fn);
			 /*For master table*/
			 call_header_fn();
			 /*for parameter table*/
			 call_parameter_fn();
			 /* for query table*/
			  call_query_fn();
			 /*for column table*/
			 call_column_fn();
			fw.write("\n</jasperReport>");
            fw.close();
            return xmlname;
          }
          catch (Exception e)
          {
              System.out.println("Create XML not Done "+e.toString());
              e.printStackTrace();
          }
          return xmlname;
   }

    public static void call_header_fn() throws Exception
 	{
		//System.out.println("in header");
			rptHeaderString = "select rdf_leftmargin,rdf_rightmargin,rdf_paperwidth,rdf_title,rdf_paperstyle,rdf_paperheight,rdf_fontname,rdf_fontsize from rept_defmst_gen where rdf_reportcode= '"+rptCode+"' and rdf_module = '"+module_name+"'";
			//rdf_reportcode,rdf_desc,rdf_filename,rdf_papersize, rdf_unit,rdf_reportviewer,rdf_procedure
			PreparedStatement psHeader = cn.prepareStatement(rptHeaderString);
             ResultSet rsHeader=psHeader.executeQuery();

			 while(rsHeader.next())
			 {
				 leftMargin=rsHeader.getInt(1);//rdf_leftmargin,
				 rightMargin=rsHeader.getInt(2);//,rdf_rightmargin
				 pagewidth=rsHeader.getInt(3);//rdf_paperwidth,
				 reporttitle=rsHeader.getString(4);//rdf_title,
				fw.write("<jasperReport");
                fw.write("\n\tname="+'"'+rptCode+'"');
				fw.write("\n\tcolumnCount="+'"'+"1"+'"');
				fw.write("\n\tprintOrder="+'"'+"Vertical"+'"');
				fw.write("\n\torientation="+'"'+rsHeader.getString(5)+'"');//rdf_paperstyle,
				fw.write("\n\tpageWidth="+'"'+pagewidth+'"');
				fw.write("\n\tpageHeight="+'"'+rsHeader.getInt(6)+'"');//rdf_paperheight,
				fw.write("\n\tcolumnWidth="+'"'+(pagewidth-60)+'"');
				fw.write("\n\tcolumnSpacing="+'"'+"0"+'"');
				fw.write("\n\tleftMargin="+'"'+leftMargin+'"');
				fw.write("\n\trightMargin="+'"'+rightMargin+'"');
				fw.write("\n\ttopMargin="+'"'+"5"+'"');
				fw.write("\n\tbottomMargin="+'"'+"5"+'"');
				fw.write("\n\twhenNoDataType="+'"'+"NoPages"+'"');
				fw.write("\n\tisTitleNewPage="+'"'+"false"+'"');
				fw.write("\n\tisSummaryNewPage="+'"'+"false"+'"'+'>');
				fw.write("\n<property name="+"\"ireport.scriptlethandling\""+" value="+"\"0\""+" />");
				fw.write("\n<property name="+"\"ireport.encoding\""+" value="+"\"UTF-8\""+" />");
				fw.write("\n<import value="+"\"java.util.*\""+" />");
				fw.write("\n<import value="+"\"net.sf.jasperreports.engine.*\""+" />");
				fw.write("\n<import value="+"\"net.sf.jasperreports.engine.data.*\""+" />");
				fontName=rsHeader.getString(7);
				fontSize=rsHeader.getInt(8);
			}
	}
 public static void  call_parameter_fn() throws Exception
	 {
			 //System.out.println("in parameter");
		  	 rptParamString="select qrpm_prmid, qrpm_prmtitle, qrpm_datatype, qrpm_colinitval  from queryrept_prmtl1_gen where qrpm_prgid= '"+rptCode+"' and qrpm_qryorrpt ='R'  and qrpm_module = '"+module_name+"' order by qrpm_dispseq" ;
		     PreparedStatement psParam = cn.prepareStatement(rptParamString);
             ResultSet rsParam=psParam.executeQuery();

			 String prmdatatype="";
			 fw.write("\n");
			 while(rsParam.next())
			 {
				 String param_name=rsParam.getString(1);
				prmdatatype=rsParam.getString(3).toLowerCase();
				if(prmdatatype.equals("varchar"))
				  prmdatatype="java.lang.String";
				if(prmdatatype.equals("number"))
				  prmdatatype="java.lang.Integer";
				if(prmdatatype.equals("real"))
				  prmdatatype="java.lang.Double";
				if(prmdatatype.equals("date"))
				  prmdatatype="java.lang.String";
//				System.out.println("41124141414124141241---"+param_name+"---"+prmdatatype);
			 	fw.write("\n<parameter name=\""+param_name+"\" isForPrompting=\"true\""+" class=\""+prmdatatype+"\">");
				String default_val= rsParam.getString(4);
				if(!rsParam.wasNull())
				fw.write("\n\t<defaultValueExpression ><![CDATA[new "+prmdatatype+"("+'"'+default_val+'"'+")]]></defaultValueExpression>");
				fw.write("\n</parameter>");
			 }
			 fw.write("\n");
	}
	 public static void call_query_fn() throws Exception
	 {
		//System.out.println("in query");
			 rptQueryString = "select rqg_reportcode, rqg_id, rqg_desc, rqg_query, rqg_where, rqg_orderby from rept_query_gen  where rqg_reportcode= '"+rptCode+"' and rqg_module = '"+module_name+"'"  ;
			 PreparedStatement psQuery = cn.prepareStatement(rptQueryString);
             ResultSet rsQuery=psQuery.executeQuery();

			 //System.out.println("----dbArray---"+dbArray);
			 fw.write("\n");
			 while (rsQuery.next())
			 {
			  	int j=0;
				 //fw.write("\n<queryString><![CDATA["+dbcolvalArray[3]+"]]></queryString>");
				 String query=rsQuery.getString(4);
				 if(rsQuery.wasNull())
				   query=" ";
				 String where=rsQuery.getString(5);
				 if(rsQuery.wasNull())
				   query=query+" ";
				 String order=rsQuery.getString(6);
				 if(rsQuery.wasNull())
  					query=query+" ";
				 rptParamString="select qrpm_prmid from queryrept_prmtl1_gen where qrpm_prgid= '"+rptCode+"' and qrpm_qryorrpt ='R' and qrpm_module = '"+module_name+"' order by qrpm_dispseq" ;
				 PreparedStatement psParam = cn.prepareStatement(rptParamString);
				 ResultSet rsParam=psParam.executeQuery();
				while(rsParam.next())
				{
					try
					{
						String paraNm=rsParam.getString(1);
			 			String qwe=":"+paraNm;
						String replace_with=":P{"+paraNm+"} ";
						query = query.replaceAll(qwe,replace_with);

					}
					catch(Exception e)
					{
						System.out.println("Exception Occured Query "+e);
					}
				}
				rsParam.close();
				while(query.indexOf(':')!=-1)
				query = query.replace(':','$');
				 fw.write("\n<queryString><![CDATA["+query+"]]></queryString>");
				 fw.write("\n");
			 }
	 }

 public static void call_column_fn()
	 {
		 //System.out.println("in column");
	 	 rptBandString="select rbm_reportcode,rbm_bandcode,rbm_desc,rbm_height, rbm_linafterband from rept_bandmst_gen where rbm_reportcode= '"+rptCode+"' and rbm_module = '"+module_name+"' ORDER BY DECODE(rbm_bandcode,'title',1,'pageHeader',2,'columnHeader',3,'detail',4,'columnFooter',5,'pageFooter',6,'lastPageFooter',7,'summary',8) " ;
	 	 //Field Tag
	   try
		{
			PreparedStatement psBand = cn.prepareStatement(rptBandString);
			ResultSet rsBand=psBand.executeQuery();

			while (rsBand.next())
			{
				//System.out.println("---rptBandString---"+rptBandString);
				String bandname=rsBand.getString(2);
				//System.out.println("inside call_column_fn-"+bandname);
				rptColString="select rcf_reportcode, rcf_bandcode, rcf_columnname, rcf_titleforreport, rcf_datatype, rcf_align, rcf_actualwidth, rcf_widthforreport, rcf_xposition, rcf_yposition, rcf_isbold, rcf_isitalic, rcf_isunderline, rcf_lineaftercolumn, rcf_multiline, rcf_spreptvalue, rcf_isstretch, rcf_isblank, rcf_rowno, rcf_colno, rcf_sprblankval from rept_column_gen where rcf_reportcode= '"+rptCode+"' and rcf_bandcode= '"+bandname+"' and rcf_module = '"+module_name+"' order by rcf_yposition,rcf_xposition" ;
				PreparedStatement psCol = cn.prepareStatement(rptColString);
				ResultSet rsCol=psCol.executeQuery();
				while (rsCol.next())
				{
					 //System.out.println("---rptColString---"+rptColString);
					 String fldNm= rsCol.getString(3);
					 if(!rsCol.wasNull())
					 {
						 String data_type=rsCol.getString(5);
						 if(data_type.indexOf("varchar")!=-1)
						   data_type="java.lang.String";
						 if(data_type.equals("number"))
						   data_type="java.lang.Integer";
						 if(data_type.equals("real"))
						   data_type="java.lang.Double";
						 if(data_type.equals("date"))
						   data_type="java.lang.String";
					 	fw.write("\n<field name="+'"'+fldNm+'"'+" class="+'"'+data_type+'"'+"/>");
					}
				}
				rsCol.close();
			}
			rsBand.close();
			String qry="select rcf_columnname,rcf_aggregatefun from rept_column_gen where rcf_aggregatefun is not null and rcf_reportcode='"+rptCode+"' and rcf_module = '"+module_name+"'";
			PreparedStatement ps_fun = cn.prepareStatement(qry);
			ResultSet rs_fun=ps_fun.executeQuery();
			while (rs_fun.next())
			{
				String colName=rs_fun.getString(1);
				String agg_fun=rs_fun.getString(2);
				if(agg_fun.equals("Nothing") || agg_fun.equals("null"))
				  continue;
				fw.write("\n<variable name=\""+colName+"_VRFUN\" class=\"java.lang.Double\" resetType=\"Report\" calculation=\""+agg_fun+"\">");
				fw.write("<variableExpression><![CDATA[$F{"+colName+"}]]></variableExpression>");
				fw.write("</variable>");
			}
			rs_fun.close();
			ps_fun.close();
			//backGround Tag
			fw.write("\n<background>\n\t<band height=\"0\"  isSplitAllowed=\"true\" >\n\t</band>\n</background>");

			//bandName="title";
			//titleBand();
			//commonFun();//title;;
			bandName="pageHeader";
			commonFun();//pageHeaderBand();
			bandName="columnHeader";
			commonFun();//columnHeaderBand();
			bandName="detail";
			commonFun();//detailBand();
			bandName="columnFooter";
			commonFun();//columnFooterBand();
			bandName="pageFooter";
			commonFun();//pageFooterBand();
			bandName="lastPageFooter";
			commonFun();//lastPageFooterBand();
			bandName="summary";
			commonFun();//summaryBand();
        }
		catch(Exception e)
		{
		  System.out.println("exception in field / background");
		  e.printStackTrace();
		}
}
public static void pageHeader()
{
	rptBandString="select  rbm_desc, rbm_height, rbm_linafterband from rept_bandmst_gen where rbm_reportcode= '"+rptCode+"' and rbm_bandcode="+"'pageHeader'";
	try
	{
		PreparedStatement psBand1 = cn.prepareStatement(rptBandString);
		ResultSet rsBand1=psBand1.executeQuery();
		boolean b=rsBand1.next();
		PreparedStatement psclient = cn.prepareStatement("select distinct ocsm_title from orgchart_mst_gen where ocsm_type='L'");
		ResultSet rsclient=psclient.executeQuery();
		if(rsclient.next())
		 {
			company_name=rsclient.getString(1);
		 }
		rptColString="select rcf_reportcode,rcf_bandcode, rcf_columnname, rcf_titleforreport,";
		rptColString=rptColString+"rcf_datatype, rcf_align, rcf_widthforreport,";
		rptColString=rptColString+"rcf_xposition, rcf_yposition, rcf_isbold, rcf_isitalic,";
		rptColString=rptColString+"rcf_isunderline, rcf_lineaftercolumn, rcf_multiline, rcf_spreptvalue,";
		rptColString=rptColString+"rcf_isstretch,";
		rptColString=rptColString+"rcf_sprblankval from rept_column_gen where rcf_reportcode= '"+rptCode+"' and rcf_bandcode='title' and rcf_module = '"+module_name+"'" ;
		PreparedStatement psCol1 = cn.prepareStatement(rptColString);

		ResultSet rsCol1=psCol1.executeQuery();
		rsCol1.next();
		int bandHeight=rsBand1.getInt(2);
//		fw.write("\n<pageHeader>");
//		fw.write("\n\t<band height=\""+bandHeight+"\" isSplitAllowed=\"true\">");
		fw.write("\n\t\t<staticText>");
		fw.write("\n\t\t\t<reportElement");
		fw.write("\n\t\t\t\tx=\"2\"");
		fw.write("\n\t\t\t\ty=\"0\"");
		fw.write("\n\t\t\t\twidth=\""+(Math.round(pagewidth/2)-leftMargin-20)+"\"");
		fw.write("\n\t\t\t\theight=\""+(17)+"\"");
		fw.write("\n\t\t\t\tforecolor=\"#000000\"");
		fw.write("\n\t\t\t\tbackcolor=\"#FFFFFF\"");
		fw.write("\n\t\t\t\tkey=\"staticText-"+staticText+"\"/>");
				 staticText++;
		fw.write("\n\t\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
		fw.write("\n\t\t\t<textElement textAlignment=\"Left\">");
		fw.write("\n\t\t\t\t<font fontName=\"Arial\" pdfFontName=\"Helvetica-Bold\" size=\"12\" isBold=\"true\"/>");
		fw.write("\n\t\t\t</textElement>");
		fw.write("\n\t\t<text><![CDATA["+company_name+"]]></text>");
		fw.write("\n\t\t</staticText>");

		fw.write("\n\t\t<staticText>");
		fw.write("\n\t\t\t<reportElement");
		fw.write("\n\t\t\t\tx=\""+Math.round(pagewidth/2)+"\"");
		fw.write("\n\t\t\t\ty=\"0\"");
		fw.write("\n\t\t\t\twidth=\""+(Math.round(pagewidth/2)-rightMargin-20)+"\"");
		fw.write("\n\t\t\t\theight=\""+(17)+"\""); //(bandHeight-2)
		fw.write("\n\t\t\t\tforecolor=\"#000000\"");
		fw.write("\n\t\t\t\tbackcolor=\"#FFFFFF\"");
		fw.write("\n\t\t\t\tkey=\"staticText-"+staticText+"\"/>");
				 staticText++;
		fw.write("\n\t\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
		fw.write("\n\t\t\t<textElement textAlignment=\"Right\">");
		fw.write("\n\t\t\t\t<font fontName=\"Arial\" pdfFontName=\"Helvetica-Bold\" size=\"12\" isBold=\"true\"/>");
		fw.write("\n\t\t\t</textElement>");
		fw.write("\n\t\t<text><![CDATA["+reporttitle+"]]></text>");
		fw.write("\n\t\t</staticText>");
/*		if(b==true && rsBand1.getString(3).toUpperCase().equals("Y"))
		{
			fw.write("\n\t\t<line direction=\"TopDown\">");
			fw.write("\n\t\t\t<reportElement");
			fw.write("\n\t\t\t\tx=\"0\"");
			fw.write("\n\t\t\t\ty=\""+(bandHeight-2)+"\"");
			fw.write("\n\t\t\t\twidth=\""+(pagewidth-(leftMargin+rightMargin)-10)+"\"");
			fw.write("\n\t\t\t\theight=\"0\"");
			fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
					lineCnt++;
			fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
			fw.write("\n\t\t\t\t</line>");
		}*/
//		fw.write("\n\t</band>");
//		fw.write("\n</pageHeader>");
		rsCol1.close();
	}
	catch(Exception e)
	{
		e.printStackTrace();
	}
}

public static void commonFun()
{

	    rptBandString="select  rbm_desc, rbm_height, rbm_linafterband, rbm_noofrows from rept_bandmst_gen where rbm_reportcode= '"+rptCode+"' and rbm_bandcode='"+bandName+"'";
		try
		{
			PreparedStatement psBand1 = cn.prepareStatement(rptBandString);
			ResultSet rsBand1=psBand1.executeQuery();
			boolean b=rsBand1.next();
			rptColString="select rcf_reportcode,rcf_bandcode, rcf_columnname, rcf_titleforreport,";
			rptColString=rptColString+"rcf_datatype, rcf_align, rcf_widthforreport,";
			rptColString=rptColString+"rcf_xposition, rcf_yposition, rcf_isbold, rcf_isitalic,";
			rptColString=rptColString+"rcf_isunderline,nvl(rcf_linebeforecolumn,'N') rcf_linebeforecolumn, nvl(rcf_lineaftercolumn,'N') rcf_lineaftercolumn , rcf_multiline,";
			rptColString=rptColString+"decode(rcf_isstretch,'Y','true','false') rcf_isstretch,";
			rptColString=rptColString+"decode(rcf_sprblankval,'Y','true','false') rcf_sprblankval, decode(rcf_spreptvalue,'Y','false','true') rcf_spreptvalue from rept_column_gen where rcf_reportcode= '"+rptCode+"' and rcf_bandcode='"+bandName+"' and rcf_module = '"+module_name+"'" ;
			PreparedStatement psCol1 = cn.prepareStatement(rptColString);
			ResultSet rsCol1=psCol1.executeQuery();
			int bandheight=rsBand1.getInt(2);
			fw.write("\n<"+bandName+">");
			if(b==true)
			  fw.write("\n\t<band height=\""+bandheight+"\" isSplitAllowed=\"true\">");
			else
			  fw.write("\n\t<band height=\"1\" isSplitAllowed=\"true\">");
			if(bandheight!=0)
			{
				if (bandName.equals("pageHeader"))
					pageHeader();
				if (bandName.equals("columnFooter"))
				{
					fw.write("\n\t\t<line direction=\"TopDown\">");
					fw.write("\n\t\t\t<reportElement");
					fw.write("\n\t\t\t\tx=\"0\"");
					fw.write("\n\t\t\t\ty=\""+1+"\"");
					fw.write("\n\t\t\t\twidth=\""+(pagewidth-(leftMargin+rightMargin)-10)+"\"");
					fw.write("\n\t\t\t\theight=\"0\"");
					fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
							lineCnt++;
					fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
					fw.write("\n\t\t\t\t</line>");
				}
				while(rsCol1.next())
				{
				   	String columnValue=rsCol1.getString(3);
					int colValueFlag=0;
					if(! rsCol1.wasNull())
						colValueFlag=1;
					String columnTitle=(String)rsCol1.getString(4);
					int colTitleFlag=0;
					if(! rsCol1.wasNull())
						colTitleFlag=1;
				    String data_type= rsCol1.getString(5);
					String col_allign=rsCol1.getString(6);
					int	col_width=rsCol1.getInt(7);
					int ydimension=rsCol1.getInt(8);
					int xdimension=rsCol1.getInt(9);
					String line_beforeflag=rsCol1.getString(13);
					String line_afterflag=rsCol1.getString(14);
					if(line_beforeflag.toUpperCase().equals("Y"))
					{
						fw.write("\n\t\t<line direction=\"TopDown\">");
						fw.write("\n\t\t\t<reportElement");
						fw.write("\n\t\t\t\tx=\""+(xdimension-1)+"\"");
						fw.write("\n\t\t\t\ty=\""+0+"\"");
						fw.write("\n\t\t\t\twidth=\"1\"");
						fw.write("\n\t\t\t\theight=\""+bandheight+"\"");
						fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
						lineCnt++;
						fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
						fw.write("\n\t\t\t\t</line>");
					}
					//System.out.println(columnTitle);
					if(colTitleFlag==1)
					{
						//System.out.println("-------------------------111111 "+columnTitle);
						fw.write("\n\t\t<staticText>");
						fw.write("\n\t\t\t<reportElement");
						fw.write("\n\t\t\t\tx=\""+xdimension+"\"");
						fw.write("\n\t\t\t\ty=\""+ydimension+"\"");
						fw.write("\n\t\t\t\twidth=\""+col_width+"\"");
						fw.write("\n\t\t\t\theight=\"17\"");
						fw.write("\n\t\t\t\tforecolor=\"#000000\"");
						fw.write("\n\t\t\t\tbackcolor=\"#FFFFFF\"");
						fw.write("\n\t\t\t\tkey=\"staticText-"+staticText+"\"/>");
						  staticText++;
						fw.write("\n\t\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
						fw.write("\n\t\t\t<textElement textAlignment=\""+col_allign+"\">");
						fw.write("\n\t\t\t\t<font fontName=\""+fontName+"\" pdfFontName=\"Helvetica-Bold\" size=\""+fontSize+"\" isBold=\"false\"/>");
						fw.write("\n\t\t\t</textElement>");
						fw.write("\n\t\t<text><![CDATA["+columnTitle+"]]></text>");
						fw.write("\n\t\t</staticText>");
					}

				   if(colValueFlag==1)
					{
						 if(data_type.indexOf("varchar")!=-1)
						   data_type="java.lang.String";
						 if(data_type.equals("number"))
						   data_type="java.lang.Integer";
						 if(data_type.equals("real"))
						   data_type="java.lang.Double";
						 if(data_type.equals("date"))
						   data_type="java.lang.String";
						if(data_type.equals("java.lang.Double"))
							fw.write("\n\t\t<textField pattern=\"#,##0.00\" isStretchWithOverflow=\""+rsCol1.getString(16)+"\" isBlankWhenNull=\""+rsCol1.getString(17)+"\" evaluationTime=\"Now\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\">");
						else
							fw.write("\n\t\t<textField isStretchWithOverflow=\""+rsCol1.getString(16)+"\" pattern=\"\" isBlankWhenNull=\""+rsCol1.getString(17)+"\" evaluationTime=\"Now\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\">");

						fw.write("\n\t\t\t<reportElement");
						fw.write("\n\t\t\t\tx=\""+xdimension+"\"");
						fw.write("\n\t\t\t\ty=\""+(ydimension)+"\"");//fw.write("\n\t\t\t\ty=\""+(ydimension-1)+"\"");
						fw.write("\n\t\t\t\twidth=\""+col_width+"\"");
						fw.write("\n\t\t\t\theight=\"17\"");
						fw.write("\n\t\t\t\tforecolor=\"#000000\"");
						fw.write("\n\t\t\t\tbackcolor=\"#FFFFFF\"");
						fw.write("\n\t\t\t\tkey=\"textField-"+textFieldCnt+"\" isPrintRepeatedValues=\""+rsCol1.getString(18)+"\" />");
						  textFieldCnt++;
						fw.write("\n\t\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
						fw.write("\n\t\t\t<textElement textAlignment=\""+col_allign+"\">");
						fw.write("\n\t\t\t\t<font fontName=\""+fontName+"\" pdfFontName=\"Helvetica-Bold\" size=\""+fontSize+"\" isBold=\"false\"/>");
						fw.write("\n\t\t\t</textElement>");
						fw.write("\n\t\t\t<textFieldExpression class=\""+data_type+"\">");
						fw.write("\n\t\t<![CDATA[$F{"+columnValue+"}]]>");
						fw.write("\n\t\t\t</textFieldExpression>");
						fw.write("\n\t\t</textField>");
					}
					if(line_afterflag.toUpperCase().equals("Y"))
					{
						fw.write("\n\t\t<line direction=\"TopDown\">");
						fw.write("\n\t\t\t<reportElement");
						fw.write("\n\t\t\t\tx=\""+(xdimension+col_width)+"\"");
						fw.write("\n\t\t\t\ty=\""+0+"\"");
						fw.write("\n\t\t\t\twidth=\"1\"");
						fw.write("\n\t\t\t\theight=\""+bandheight+"\"");
						fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
						lineCnt++;
						fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
						fw.write("\n\t\t\t\t</line>");
					}
				}
				if(b==true && rsBand1.getString(3).toUpperCase().equals("Y"))
				{
					fw.write("\n\t\t<line direction=\"TopDown\">");
					fw.write("\n\t\t\t<reportElement");
					fw.write("\n\t\t\t\tx=\"1\"");
					fw.write("\n\t\t\t\ty=\""+(bandheight-1)+"\"");
					fw.write("\n\t\t\t\twidth=\""+(pagewidth-(leftMargin+rightMargin)-10)+"\"");
					fw.write("\n\t\t\t\theight=\"0\"");
					fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
					lineCnt++;
					fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
					fw.write("\n\t\t\t\t</line>");
				}
				if(bandName.equals("pageFooter") || bandName.equals("lastPageFooter"))
				{
					fw.write("\n\t\t<line direction=\"TopDown\">");
					fw.write("\n\t\t\t<reportElement");
					fw.write("\n\t\t\t\tx=\"0\"");
					fw.write("\n\t\t\t\ty=\""+(0)+"\"");
					fw.write("\n\t\t\t\twidth=\""+(pagewidth-(leftMargin+rightMargin)-10)+"\"");
					fw.write("\n\t\t\t\theight=\"1\"");
					fw.write("\n\t\t\t\tkey=\"line-"+lineCnt+"\"/>");
					lineCnt++;
					fw.write("\n\t\t\t\t<graphicElement stretchType=\"NoStretch\"/>");
					fw.write("\n\t\t\t\t</line>");

					fw.write("\n\t\t<textField isStretchWithOverflow=\"false\" pattern=\"dd/MM/yyyy\" isBlankWhenNull=\"false\" evaluationTime=\"Now\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\" >");
					fw.write("\n\t\t<reportElement");
					fw.write("\n\t\t\tx=\""+((pagewidth-rightMargin)-120)+"\"");
					fw.write("\n\t\t\ty=\"4\"");
					fw.write("\n\t\t\twidth=\"100\"");
					fw.write("\n\t\t\theight=\""+(17)+"\"");
					fw.write("\n\t\t\tforecolor=\"#000000\"");
					fw.write("\n\t\t\tkey=\"textField-"+textFieldCnt+"\"/>");
					textFieldCnt++;
					fw.write("\n\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
					fw.write("\n\t\t<textElement>");
					fw.write("\n\t\t<font size=\"10\"/>");
					fw.write("\n\t\t</textElement>");
					fw.write("\n\t\t<textFieldExpression  class=\"java.util.Date\"><![CDATA[new Date()]]></textFieldExpression>");
					fw.write("\n\t\t</textField>");

					fw.write("\n\t\t<textField isStretchWithOverflow=\"false\" pattern=\"\" isBlankWhenNull=\"false\" evaluationTime=\"Now\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\" >");
					fw.write("\n\t\t<reportElement");
					fw.write("\n\t\t\tx=\"5\"");
					fw.write("\n\t\t\ty=\"4\"");
					fw.write("\n\t\t\twidth=\"66\"");
					fw.write("\n\t\t\theight=\""+(17)+"\"");
					fw.write("\n\t\t\tforecolor=\"#000000\"");
					fw.write("\n\t\t\tkey=\"textField-"+textFieldCnt+"\"/>");
					textFieldCnt++;
					fw.write("\n\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
					fw.write("\n\t\t<textElement textAlignment=\"Right\">");
					fw.write("\n\t\t\t<font/>");
					fw.write("\n\t\t</textElement>");
					fw.write("\n\t\t<textFieldExpression   class=\"java.lang.String\"><![CDATA[\"Page \" + $V{PAGE_NUMBER} + \" of \"]]></textFieldExpression>");
					fw.write("\n\t\t</textField>");
					fw.write("\n\t\t<textField isStretchWithOverflow=\"false\" pattern=\"\" isBlankWhenNull=\"false\" evaluationTime=\"Report\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\" >");
					fw.write("\n\t\t<reportElement");
					fw.write("\n\t\t\tmode=\"Transparent\"");
					fw.write("\n\t\t\tx=\"83\"");
					fw.write("\n\t\t\ty=\"4\"");
					fw.write("\n\t\t\twidth=\"36\"");
					fw.write("\n\t\t\theight=\""+(17)+"\"");
					fw.write("\n\t\t\tforecolor=\"#000000\"");
					fw.write("\n\t\t\tbackcolor=\"#FFFFFF\"");
					fw.write("\n\t\t\tkey=\"textField-"+textFieldCnt+"\"/>");
					textFieldCnt++;
					fw.write("\n\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
					fw.write("\n\t\t<textElement textAlignment=\"Left\">");
					fw.write("\n\t\t\t<font size=\"10\" isBold=\"false\" isItalic=\"false\" isUnderline=\"false\" isPdfEmbedded =\"false\" isStrikeThrough=\"false\" />");
					fw.write("\n\t\t\t</textElement>");
					fw.write("\n\t\t\t<textFieldExpression   class=\"java.lang.String\"><![CDATA[\"\" + $V{PAGE_NUMBER}]]></textFieldExpression>");
					fw.write("\n\t\t</textField>");

				}
				if(bandName.equals("columnFooter"))
				{
					// SUM AVG ---
					String qry="select rcf_yposition,rcf_widthforreport,rcf_align,rcf_columnname from rept_column_gen where rcf_aggregatefun is not null and rcf_reportcode='"+rptCode+"' and rcf_module = '"+module_name+"'";
					PreparedStatement agg_fun = cn.prepareStatement(qry);
					ResultSet rs_fun=agg_fun.executeQuery();
					while(rs_fun.next())
					 {
						fw.write("\n\t\t<textField pattern=\"#,##0.00\" isStretchWithOverflow=\"false\" isBlankWhenNull=\"true\" evaluationTime=\"Now\" hyperlinkType=\"None\"  hyperlinkTarget=\"Self\" >");
						fw.write("\n\t\t<reportElement");
						fw.write("\n\t\t\tx=\""+rs_fun.getInt(1)+"\"");
						fw.write("\n\t\t\ty=\"4\"");
						fw.write("\n\t\t\twidth=\""+rs_fun.getInt(2)+"\"");
						fw.write("\n\t\t\theight=\""+(17)+"\"");
						fw.write("\n\t\t\tforecolor=\"#000000\"");
						fw.write("\n\t\t\tkey=\"textField-"+textFieldCnt+"\"/>");
						textFieldCnt++;
						fw.write("\n\t\t<box topBorder=\"None\" topBorderColor=\"#000000\" leftBorder=\"None\" leftBorderColor=\"#000000\" rightBorder=\"None\" rightBorderColor=\"#000000\" bottomBorder=\"None\" bottomBorderColor=\"#000000\"/>");
						fw.write("\n\t\t<textElement textAlignment=\""+rs_fun.getString(3)+"\">");
						fw.write("\n\t\t<font size=\""+(fontSize+1)+"\"/>");
						fw.write("\n\t\t</textElement>");
						fw.write("\n\t\t<textFieldExpression   class=\"java.lang.Double\"><![CDATA[$V{"+rs_fun.getString(4)+"_VRFUN}]]></textFieldExpression>");
						fw.write("\n\t\t</textField>");
					}
					rs_fun.close();
					agg_fun.close();
				}
			}
			fw.write("\n\t</band>");
			fw.write("\n</"+bandName+">");
			rsBand1.close();
			rsCol1.close();
		}
		catch(Exception e)
		{
			System.out.println("Error In"+bandName);
			e.printStackTrace();
	    }
}
}