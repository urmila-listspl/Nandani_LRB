
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">

<link rel="stylesheet" href="../../csslib/common.css">

<script src="../js/CopyOtherQryfrm.js"></script>
<script src="../../jslib_fin/library.js"></script>
<script src="../../jslib_fin/keyListener.js"></script>
<html>
     <head>
		<title>Copy Data</title>
	</head>
	<body class="form_bgcolor" onLoad="onLoadCopy()">
		<form name="CopyOtherQryfrm" id="CopyOtherQryfrm">
		  <table align="left"  id="copy_other">
			  <br>
			<tr align="center">
			     <td  class="for_tabledata_center" align="right">
				   <label id="lbl_module">Module Name</label>
				 </td>
				<td>
				 <input type="text" name="module" id="module" class="smallcodechar_property" onFocus="callcurobj(this)" onBlur="validation(this)">
			    </td>
			    <td  class="for_tabledata_right" align="right">
				   <label id="lbl_module">Module Description</label>
				</td> 
				<td align="left">
				  <input type="text" name="module_desc" id="module_desc"  class="nmordesc_property" onBlur="validation(this)" disabled>
			   </td>
			</tr>
    		<tr align="center">
				<td  class="for_tabledata_center" align="right">
				   <label id="lbl_qryid">Query ID</label>
				 </td>
				 <td>
				   <input type="text" name=" " id="query_id" class="smallcodechar_property" onFocus="callcurobj(this)" onBlur="validation(this)">
				 </td>
				<td  class="for_tabledata_right" align="right">
				  <label id="lbl_qryid" class="for_tabledata_right">Query Description</label>
				 </td>
				 <td align="left">
					   <input type="text" name="query_desc" id="query_desc" class="nmordesc_property" onBlur="validation(this)" disabled >
			       </td>
			  </tr>
			 <tr align="center" >
			 <td colspan="4">
               <input type="button" name="ok"  id="ok" value="Ok" onClick="displov22()" class="for_smallbutton">
             </td>
    		</tr>
		  </table>
		</form>
	</body>
</html>
